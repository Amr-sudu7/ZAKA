// Shared Utility Functions

// Language Translations
const translations = {
  en: {
    // Navigation & General
    'welcome': 'Welcome to SchoolHub',
    'home': 'Home',
    'login': 'Login',
    'logout': 'Logout',
    'register': 'Register',
    'dashboard': 'Dashboard',
    'admin_panel': 'Admin Panel',
    'courses': 'Courses',
    'health': 'Health Records',
    'schedule': 'Schedule',
    'theme': 'Theme',
    'language': 'Language',
    
    // Login Page
    'email': 'Email',
    'password': 'Password',
    'sign_in': 'Sign In',
    'dont_have_account': "Don't have an account?",
    'invalid_credentials': 'Invalid email or password',
    'please_login': 'Please log in first',
    
    // Register Page
    'register_title': 'Register',
    'full_name': 'Full Name',
    'select_role': 'Select Your Role',
    'student': '👨‍🎓 Student',
    'nurse': '👩‍⚕️ Nurse',
    'bus_driver': '🚌 Bus Driver',
    'location': 'Location (Optional)',
    'confirm_password': 'Confirm Password',
    'password_mismatch': 'Passwords do not match',
    'email_exists': 'Email already registered',
    'registration_success': 'Registration successful! Waiting for admin approval.',
    'name_required': 'Name is required',
    'name_length': 'Name must be at least 2 characters',
    'role_required': 'Please select a role',
    'email_invalid': 'Please enter a valid email',
    'password_length': 'Password must be at least 6 characters',
    
    // Dashboard
    'my_courses': 'My Courses',
    'available_courses': 'Available Courses',
    'request_access': 'Request Access',
    'enrolled_students': 'Enrolled Students',
    'pending_requests': 'Pending Requests',
    'approve': 'Approve',
    'reject': 'Reject',
    'no_courses': 'No courses available',
    
    // Admin Panel
    'admin': 'Admin',
    'manage_users': 'Manage Users',
    'view_courses': 'View Courses',
    'user_id': 'User ID',
    'name': 'Name',
    'role': 'Role',
    'status': 'Status',
    'actions': 'Actions',
    'approve_user': 'Approve',
    'reject_user': 'Reject',
    'delete_user': 'Delete',
    'pending': 'Pending',
    'approved': 'Approved',
    'rejected': 'Rejected',
    
    // Health
    'health_records': 'Health Records',
    'add_health_record': 'Add Health Record',
    'blood_type': 'Blood Type',
    'allergies': 'Allergies',
    'medical_conditions': 'Medical Conditions',
    'date': 'Date',
    'doctor': 'Doctor',
    'notes': 'Notes',
    'save': 'Save',
    'no_records': 'No health records',
    
    // Schedule
    'class_schedule': 'Class Schedule',
    'time': 'Time',
    'subject': 'Subject',
    'teacher': 'Teacher',
    'room': 'Room',
    
    // Messages
    'success': 'Success!',
    'error': 'Error!',
    'loading': 'Loading...',
    'please_fill_form': 'Please fill in all required fields'
  },
  ar: {
    // Navigation & General
    'welcome': 'أهلا بك في ZAKA Project',
    'home': 'الرئيسية',
    'login': 'تسجيل الدخول',
    'logout': 'تسجيل الخروج',
    'register': 'التسجيل',
    'dashboard': 'لوحة التحكم',
    'admin_panel': 'لوحة الإدارة',
    'courses': 'الدورات',
    'health': 'السجلات الصحية',
    'schedule': 'الجدول الزمني',
    'theme': 'المظهر',
    'language': 'اللغة',
    
    // Login Page
    'email': 'البريد الإلكتروني',
    'password': 'كلمة المرور',
    'sign_in': 'تسجيل الدخول',
    'dont_have_account': 'ليس لديك حساب؟',
    'invalid_credentials': 'بريد إلكتروني أو كلمة مرور غير صحيحة',
    'please_login': 'يرجى تسجيل الدخول أولاً',
    
    // Register Page
    'register_title': 'التسجيل',
    'full_name': 'الاسم الكامل',
    'select_role': 'اختر دورك',
    'student': '👨‍🎓 طالب',
    'nurse': '👩‍⚕️ ممرضة',
    'bus_driver': '🚌 سائق الحافلة',
    'location': 'الموقع (اختياري)',
    'confirm_password': 'تأكيد كلمة المرور',
    'password_mismatch': 'كلمات المرور غير متطابقة',
    'email_exists': 'البريد الإلكتروني مسجل بالفعل',
    'registration_success': 'تم التسجيل بنجاح! في انتظار موافقة المسؤول.',
    'name_required': 'الاسم مطلوب',
    'name_length': 'يجب أن يكون الاسم 2 حرف على الأقل',
    'role_required': 'يرجى اختيار دور',
    'email_invalid': 'يرجى إدخال بريد إلكتروني صحيح',
    'password_length': 'يجب أن تكون كلمة المرور 6 أحرف على الأقل',
    
    // Dashboard
    'my_courses': 'دوراتي',
    'available_courses': 'الدورات المتاحة',
    'request_access': 'طلب الوصول',
    'enrolled_students': 'الطلاب المسجلون',
    'pending_requests': 'الطلبات المعلقة',
    'approve': 'الموافقة',
    'reject': 'الرفض',
    'no_courses': 'لا توجد دورات متاحة',
    
    // Admin Panel
    'admin': 'إدارة',
    'manage_users': 'إدارة المستخدمين',
    'view_courses': 'عرض الدورات',
    'user_id': 'معرف المستخدم',
    'name': 'الاسم',
    'role': 'الدور',
    'status': 'الحالة',
    'actions': 'الإجراءات',
    'approve_user': 'الموافقة',
    'reject_user': 'الرفض',
    'delete_user': 'حذف',
    'pending': 'معلق',
    'approved': 'موافق',
    'rejected': 'مرفوض',
    
    // Health
    'health_records': 'السجلات الصحية',
    'add_health_record': 'إضافة سجل صحي',
    'blood_type': 'فصيلة الدم',
    'allergies': 'الحساسية',
    'medical_conditions': 'الحالات الطبية',
    'date': 'التاريخ',
    'doctor': 'الطبيب',
    'notes': 'ملاحظات',
    'save': 'حفظ',
    'no_records': 'لا توجد سجلات صحية',
    
    // Schedule
    'class_schedule': 'جدول الفصل',
    'time': 'الوقت',
    'subject': 'الموضوع',
    'teacher': 'المعلم',
    'room': 'الفصل',
    
    // Messages
    'success': 'نجح!',
    'error': 'خطأ!',
    'loading': 'جاري التحميل...',
    'please_fill_form': 'يرجى ملء جميع الحقول المطلوبة'
  }
};

// Get current language from localStorage (default to English)
function getCurrentLanguage() {
  return localStorage.getItem('language') || 'en';
}

// Set language and save to localStorage
function setLanguage(lang) {
  localStorage.setItem('language', lang);
  document.documentElement.lang = lang;
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  updatePageLanguage();
}

// Get translated text
function t(key) {
  const lang = getCurrentLanguage();
  return translations[lang][key] || translations['en'][key] || key;
}

// Update page language for all elements with data-i18n attribute
function updatePageLanguage() {
  const lang = getCurrentLanguage();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  
  // Update direction for Arabic
  if (lang === 'ar') {
    document.body.style.direction = 'rtl';
    document.body.style.textAlign = 'right';
  } else {
    document.body.style.direction = 'ltr';
    document.body.style.textAlign = 'left';
  }
}

// Initialize language on page load
function initializeLanguage() {
  const lang = getCurrentLanguage();
  document.documentElement.lang = lang;
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  if (lang === 'ar') {
    document.body.style.direction = 'rtl';
    document.body.style.textAlign = 'right';
  } else {
    document.body.style.direction = 'ltr';
    document.body.style.textAlign = 'left';
  }
}

// Initialize default admin on first load
function initializeDefaultAdmin() {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  
  // Check if admin already exists
  const adminExists = users.some(u => u.email === 'admin@gmail.com');
  
  if (!adminExists) {
    const defaultAdmin = {
      id: Date.now(),
      name: 'Admin',
      email: 'admin@gmail.com',
      password: hashPassword('admin123'),
      role: 'admin',
      status: 'approved',
      created_at: new Date().toISOString()
    };
    
    users.push(defaultAdmin);
    localStorage.setItem('users', JSON.stringify(users));
  }
}

// Improved Success Toast Message
function showSuccessMessage(message) {
  // Create toast element
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Show Error Toast
function showErrorToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast error';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Show Info Toast
function showInfoToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast info';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Validate Email Format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Simple Password Hash (Base64 - NOT FOR PRODUCTION)
function hashPassword(password) {
  return btoa(password);
}

// Show Error Message
function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  if (!errorElement) return;
  errorElement.textContent = message;
  errorElement.classList.add('show');
}

// Clear All Error Messages for a Form
function clearErrorMessages(formType) {
  const errorElements = document.querySelectorAll(`#${formType}-form .error-message`);
  errorElements.forEach(el => {
    el.classList.remove('show');
    el.textContent = '';
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initializeDefaultAdmin();
});

// ===== LANGUAGE TOGGLE FUNCTION (Must be in script.js) =====
window.toggleLanguage = function() {
  try {
    console.log('🌐 Toggle Language Called from script.js');
    const currentLang = localStorage.getItem('language') || 'en';
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    
    // Save to localStorage
    localStorage.setItem('language', newLang);
    console.log('✅ Saved to localStorage:', newLang);
    console.log('✅ Verify read from localStorage:', localStorage.getItem('language'));
    
    // Update HTML document
    document.documentElement.lang = newLang;
    document.documentElement.setAttribute('lang', newLang);
    document.body.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.direction = newLang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.textAlign = newLang === 'ar' ? 'right' : 'left';
    
    // Update button
    const btn = document.getElementById('languageToggle');
    if (btn) {
      btn.textContent = '🌐 ' + (newLang === 'en' ? 'EN/العربية' : 'EN/العربية');
    }
    
    // Update page translations
    if (typeof updatePageLanguage === 'function') {
      console.log('✅ Calling updatePageLanguage');
      updatePageLanguage();
    }
  } catch(e) {
    console.error('❌ Language toggle error:', e);
  }
};

// ===== THEME TOGGLE FUNCTION =====
window.toggleTheme = function() {
  const isDark = document.body.classList.toggle('dark-theme');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  console.log('Theme toggled to:', isDark ? 'dark' : 'light');
};

// ===== LOGOUT FUNCTION =====
window.logout = function() {
  localStorage.removeItem('currentUser');
  console.log('Logging out...');
  if (typeof showSuccessMessage !== 'undefined') {
    showSuccessMessage('✓ Logged out successfully!');
  }
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
};

// ===== UPDATE NAVBAR FUNCTION =====
window.updateNavbar = function() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const logoutBtn = document.getElementById('logoutBtn');
  const dashboardLink = document.getElementById('dashboardLink');
  const adminLink = document.getElementById('adminLink');
  const teacherLink = document.getElementById('teacherLink');
  const coursesLink = document.getElementById('coursesLink');
  const scheduleLink = document.getElementById('scheduleLink');
  const healthLink = document.getElementById('healthLink');
  const nurseReportsLink = document.getElementById('nurseReportsLink');
  const driverDashLink = document.getElementById('driverDashLink');
  
  // Hide logout and all role-specific links by default
  if (logoutBtn) logoutBtn.style.display = 'none';
  if (dashboardLink) dashboardLink.style.display = 'none';
  if (adminLink) adminLink.style.display = 'none';
  if (teacherLink) teacherLink.style.display = 'none';
  if (coursesLink) coursesLink.style.display = 'none';
  if (scheduleLink) scheduleLink.style.display = 'none';
  if (healthLink) healthLink.style.display = 'none';
  if (nurseReportsLink) nurseReportsLink.style.display = 'none';
  if (driverDashLink) driverDashLink.style.display = 'none';
  
  // Show logout and role-specific links only if user is logged in
  if (currentUser) {
    if (logoutBtn) logoutBtn.style.display = 'block';
    if (dashboardLink) dashboardLink.style.display = 'block';
    
    if (currentUser.role === 'admin') {
      if (adminLink) adminLink.style.display = 'block';
    } else if (currentUser.role === 'teacher') {
      if (teacherLink) teacherLink.style.display = 'block';
      if (scheduleLink) scheduleLink.style.display = 'block';
    } else if (currentUser.role === 'student') {
      if (coursesLink) coursesLink.style.display = 'block';
      if (scheduleLink) scheduleLink.style.display = 'block';
      if (healthLink) healthLink.style.display = 'block';
    } else if (currentUser.role === 'bus_driver') {
      if (driverDashLink) driverDashLink.style.display = 'block';
    } else if (currentUser.role === 'nurse') {
      if (nurseReportsLink) nurseReportsLink.style.display = 'block';
      if (healthLink) healthLink.style.display = 'block';
    } else if (currentUser.role === 'doctor') {
      if (healthLink) healthLink.style.display = 'block';
    }
  }
  console.log('Navbar updated. Current user:', currentUser);
};

