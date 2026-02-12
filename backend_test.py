import requests
import sys
import json
from datetime import datetime, timedelta

class AppointmentAPITester:
    def __init__(self, base_url="https://saha-takvim.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.user_token = None
        self.admin_token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_user_id = None
        self.admin_user_id = None

    def run_test(self, name, method, endpoint, expected_status, data=None, token=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        if token:
            headers['Authorization'] = f'Bearer {token}'

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return success, response.json()
                except:
                    return success, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_detail = response.json()
                    print(f"   Error: {error_detail}")
                except:
                    print(f"   Response: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_user_registration(self):
        """Test user registration"""
        test_user_data = {
            "first_name": "Test",
            "last_name": "User", 
            "email": "test@example.com",
            "phone": "0555 123 45 67",
            "password": "test123"
        }
        
        success, response = self.run_test(
            "User Registration",
            "POST", 
            "auth/register",
            200,
            data=test_user_data
        )
        
        if success and 'access_token' in response:
            self.user_token = response['access_token']
            self.test_user_id = response['user']['id']
            print(f"   User ID: {self.test_user_id}")
            return True
        return False

    def test_admin_login(self):
        """Test admin login"""
        admin_data = {
            "email": "admin@test.com",
            "password": "admin123"
        }
        
        success, response = self.run_test(
            "Admin Login",
            "POST",
            "auth/login", 
            200,
            data=admin_data
        )
        
        if success and 'access_token' in response:
            self.admin_token = response['access_token']
            self.admin_user_id = response['user']['id']
            print(f"   Admin ID: {self.admin_user_id}")
            print(f"   Admin Role: {response['user']['role']}")
            return True
        return False

    def test_user_login(self):
        """Test user login"""
        login_data = {
            "email": "test@example.com",
            "password": "test123"
        }
        
        success, response = self.run_test(
            "User Login",
            "POST",
            "auth/login",
            200,
            data=login_data
        )
        
        if success and 'access_token' in response:
            # Update token in case it's different
            self.user_token = response['access_token']
            return True
        return False

    def test_get_current_user(self):
        """Test get current user endpoint"""
        success, response = self.run_test(
            "Get Current User",
            "GET",
            "auth/me",
            200,
            token=self.user_token
        )
        return success

    def test_create_appointment(self):
        """Test creating an appointment"""
        # Use tomorrow's date
        tomorrow = datetime.now() + timedelta(days=1)
        appointment_data = {
            "date": tomorrow.strftime("%Y-%m-%d"),
            "time": "14:00"
        }
        
        success, response = self.run_test(
            "Create Appointment",
            "POST",
            "appointments",
            200,
            data=appointment_data,
            token=self.user_token
        )
        
        if success and 'id' in response:
            self.appointment_id = response['id']
            print(f"   Appointment ID: {self.appointment_id}")
            return True
        return False

    def test_duplicate_appointment(self):
        """Test preventing duplicate appointments"""
        # Try to book the same time slot
        tomorrow = datetime.now() + timedelta(days=1)
        appointment_data = {
            "date": tomorrow.strftime("%Y-%m-%d"),
            "time": "14:00"
        }
        
        success, response = self.run_test(
            "Duplicate Appointment Prevention",
            "POST",
            "appointments",
            400,  # Should fail with 400
            data=appointment_data,
            token=self.user_token
        )
        return success

    def test_get_user_appointments(self):
        """Test getting user's appointments"""
        success, response = self.run_test(
            "Get User Appointments",
            "GET",
            "appointments",
            200,
            token=self.user_token
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} appointments")
            return True
        return False

    def test_get_availability(self):
        """Test getting availability for a date"""
        tomorrow = datetime.now() + timedelta(days=1)
        date_str = tomorrow.strftime("%Y-%m-%d")
        
        success, response = self.run_test(
            "Get Date Availability",
            "GET",
            f"appointments/availability/{date_str}",
            200
        )
        
        if success and 'booked_times' in response:
            print(f"   Booked times: {response['booked_times']}")
            return True
        return False

    def test_admin_get_all_appointments(self):
        """Test admin getting all appointments"""
        success, response = self.run_test(
            "Admin Get All Appointments",
            "GET",
            "appointments/all",
            200,
            token=self.admin_token
        )
        
        if success and isinstance(response, list):
            print(f"   Total appointments: {len(response)}")
            return True
        return False

    def test_user_cannot_access_admin_endpoint(self):
        """Test that regular user cannot access admin endpoints"""
        success, response = self.run_test(
            "User Access Admin Endpoint (Should Fail)",
            "GET",
            "appointments/all",
            403,  # Should fail with 403
            token=self.user_token
        )
        return success

    def test_delete_appointment_as_user(self):
        """Test user deleting their own appointment"""
        if hasattr(self, 'appointment_id'):
            success, response = self.run_test(
                "Delete Own Appointment",
                "DELETE",
                f"appointments/{self.appointment_id}",
                200,
                token=self.user_token
            )
            return success
        else:
            print("❌ No appointment ID available for deletion test")
            return False

    def test_create_appointment_for_admin_deletion(self):
        """Create another appointment for admin deletion test"""
        tomorrow = datetime.now() + timedelta(days=1)
        appointment_data = {
            "date": tomorrow.strftime("%Y-%m-%d"),
            "time": "15:00"
        }
        
        success, response = self.run_test(
            "Create Appointment for Admin Test",
            "POST",
            "appointments",
            200,
            data=appointment_data,
            token=self.user_token
        )
        
        if success and 'id' in response:
            self.admin_test_appointment_id = response['id']
            return True
        return False

    def test_admin_delete_any_appointment(self):
        """Test admin deleting any appointment"""
        if hasattr(self, 'admin_test_appointment_id'):
            success, response = self.run_test(
                "Admin Delete Any Appointment",
                "DELETE",
                f"appointments/{self.admin_test_appointment_id}",
                200,
                token=self.admin_token
            )
            return success
        else:
            print("❌ No appointment ID available for admin deletion test")
            return False

def main():
    print("🚀 Starting Appointment Booking API Tests")
    print("=" * 50)
    
    tester = AppointmentAPITester()
    
    # Test sequence
    tests = [
        ("Root API", tester.test_root_endpoint),
        ("User Registration", tester.test_user_registration),
        ("User Login", tester.test_user_login),
        ("Get Current User", tester.test_get_current_user),
        ("Admin Login", tester.test_admin_login),
        ("Create Appointment", tester.test_create_appointment),
        ("Duplicate Prevention", tester.test_duplicate_appointment),
        ("Get User Appointments", tester.test_get_user_appointments),
        ("Get Availability", tester.test_get_availability),
        ("Admin Get All", tester.test_admin_get_all_appointments),
        ("User Access Admin (Fail)", tester.test_user_cannot_access_admin_endpoint),
        ("Delete Own Appointment", tester.test_delete_appointment_as_user),
        ("Create for Admin Test", tester.test_create_appointment_for_admin_deletion),
        ("Admin Delete Any", tester.test_admin_delete_any_appointment),
    ]
    
    failed_tests = []
    
    for test_name, test_func in tests:
        try:
            if not test_func():
                failed_tests.append(test_name)
        except Exception as e:
            print(f"❌ {test_name} - Exception: {str(e)}")
            failed_tests.append(test_name)
    
    # Print results
    print("\n" + "=" * 50)
    print("📊 TEST RESULTS")
    print("=" * 50)
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    print(f"Success rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if failed_tests:
        print(f"\n❌ Failed tests: {', '.join(failed_tests)}")
        return 1
    else:
        print("\n✅ All tests passed!")
        return 0

if __name__ == "__main__":
    sys.exit(main())