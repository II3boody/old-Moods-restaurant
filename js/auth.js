// Register + Sign In (localStorage)
// Keys: restaurantUsers, loggedInUser, loggedInUserName
document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const signinForm = document.getElementById('signin-form');
    const form = signupForm || signinForm;
    if (!form) return;

    const message = form.querySelector('.message');

    const TEXT = {
        en: {
            required: 'This field is required.',
            name: 'Use letters only (3 to 30), no numbers or symbols.',
            email: 'Enter a valid email, e.g. name@example.com',
            emailUsed: 'This email is already registered.',
            phone: 'Enter a valid Egyptian mobile: 11 digits starting with 010, 011, 012 or 015.',
            phoneUsed: 'This phone number is already registered.',
            location: 'Enter your city or area (at least 3 characters, including letters).',
            password: 'Password does not meet all the rules below.',
            passwordWeak: 'This password is too common or contains your name or email.',
            match: 'Passwords do not match.',
            fix: 'Please fix the highlighted fields.',
            wrong: 'Invalid email or password.',
            storage: 'Could not save your data. Check your browser storage settings.',
            created: 'Account created successfully!',
            signedIn: 'Signed in successfully!',
            show: 'Show', hide: 'Hide',
            rules: ['8 to 64 characters', 'Uppercase letter (A-Z)', 'Lowercase letter (a-z)', 'Number (0-9)', 'Symbol (!@#$...)', 'No spaces']
        },
        ar: {
            required: 'الحقل ده مطلوب.',
            name: 'الاسم حروف بس (من 3 لـ 30) من غير أرقام أو رموز.',
            email: 'اكتب إيميل صحيح، مثال: name@example.com',
            emailUsed: 'الإيميل ده متسجل قبل كده.',
            phone: 'اكتب رقم موبايل مصري صحيح: 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015.',
            phoneUsed: 'رقم الموبايل ده متسجل قبل كده.',
            location: 'اكتب المدينة أو المنطقة (3 حروف على الأقل).',
            password: 'الباسورد مش مستوفي كل الشروط اللي تحت.',
            passwordWeak: 'الباسورد ده سهل أو فيه اسمك أو الإيميل.',
            match: 'الباسوردين مش زي بعض.',
            fix: 'صلّح الحقول المتعلّمة بالأحمر.',
            wrong: 'الإيميل أو الباسورد غلط.',
            storage: 'معرفناش نحفظ البيانات. راجع إعدادات المتصفح.',
            created: 'الحساب اتعمل بنجاح!',
            signedIn: 'تم تسجيل الدخول!',
            show: 'إظهار', hide: 'إخفاء',
            rules: ['من 8 لـ 64 حرف', 'حرف كابيتال (A-Z)', 'حرف سمول (a-z)', 'رقم (0-9)', 'رمز (!@#$...)', 'من غير مسافات']
        }
    };
    const t = key => TEXT[document.documentElement.lang === 'ar' ? 'ar' : 'en'][key];

    const PASSWORD_RULES = [
        p => p.length >= 8 && p.length <= 64,
        p => /[A-Z]/.test(p),
        p => /[a-z]/.test(p),
        p => /\d/.test(p),
        p => /[^A-Za-z0-9\s]/.test(p),
        p => p !== '' && !/\s/.test(p)
    ];
    const COMMON = ['password', 'qwerty', '123456', 'abc123', 'admin', 'welcome', 'iloveyou'];

    // Arabic digits -> English, drop spaces/dashes, +20 -> 0
    const normalizePhone = value => value
        .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .replace(/[\s()-]/g, '')
        .replace(/^(\+20|0020)/, '0');
    const normalizeEmail = value => value.trim().toLowerCase();

    function getUsers() {
        try {
            const users = JSON.parse(localStorage.getItem('restaurantUsers'));
            return Array.isArray(users) ? users : [];
        } catch {
            return [];
        }
    }

    const value = id => (form.querySelector('#' + id)?.value || '');

    // Each validator returns an error key, or '' when valid
    const validators = {
        email: v => {
            const email = normalizeEmail(v);
            if (!email) return 'required';
            if (!/^[a-z0-9_%+-]+(\.[a-z0-9_%+-]+)*@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(email)) return 'email';
            if (signupForm && getUsers().some(u => u.email === email)) return 'emailUsed';
            return '';
        },
        password: v => {
            if (!v) return 'required';
            if (signinForm) return ''; // old accounts may have simpler passwords
            if (!PASSWORD_RULES.every(rule => rule(v))) return 'password';
            const low = v.toLowerCase();
            const own = [normalizeEmail(value('email')).split('@')[0], ...value('username').toLowerCase().split(/\s+/)];
            if ([...COMMON, ...own.filter(part => part.length >= 3)].some(word => low.includes(word))) return 'passwordWeak';
            return '';
        }
    };

    if (signupForm) {
        Object.assign(validators, {
            username: v => {
                const name = v.trim();
                if (!name) return 'required';
                const valid = /^[A-Za-z\u0621-\u065F ]{3,30}$/.test(name) && name.replace(/ /g, '').length >= 3;
                return valid ? '' : 'name';
            },
            phone: v => {
                if (!v.trim()) return 'required';
                const phone = normalizePhone(v);
                if (!/^01[0125]\d{8}$/.test(phone) || /^(\d)\1{7}$/.test(phone.slice(3))) return 'phone';
                return getUsers().some(u => u.phone === phone) ? 'phoneUsed' : '';
            },
            location: v => {
                const place = v.trim();
                if (!place) return 'required';
                return /^[A-Za-z\u0621-\u065F0-9٠-٩ ,،.-]{3,60}$/.test(place) && /[A-Za-z\u0621-\u064A]{2}/.test(place) ? '' : 'location';
            },
            password2: v => {
                if (!v) return 'required';
                return v === value('password') ? '' : 'match';
            }
        });
    }

    const fields = [...form.querySelectorAll('input')].filter(input => validators[input.id]);
    const touched = new Set();
    const errors = {};
    const toggles = [];
    let rulesList = null;
    let status = null; // { key, ok }

    fields.forEach(input => {
        const error = document.createElement('small');
        error.className = 'field-error';
        error.id = input.id + '-error';
        error.setAttribute('aria-live', 'polite');
        errors[input.id] = error;
        input.setAttribute('aria-describedby', error.id);

        let anchor = input;
        if (input.type === 'password') {
            const wrap = document.createElement('div');
            wrap.className = 'password-wrap';
            input.before(wrap);
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'toggle-password';
            toggle.addEventListener('click', () => {
                input.type = input.type === 'password' ? 'text' : 'password';
                render();
            });
            wrap.append(input, toggle);
            toggles.push({ input, toggle });
            anchor = wrap;
        }
        anchor.after(error);

        if (signupForm && input.id === 'password') {
            rulesList = document.createElement('ul');
            rulesList.className = 'password-rules';
            PASSWORD_RULES.forEach(() => rulesList.append(document.createElement('li')));
            error.after(rulesList);
        }

        input.addEventListener('input', () => { status = null; render(); });
        input.addEventListener('blur', () => {
            if (input.value) touched.add(input.id);
            render();
        });
    });

    function render() {
        fields.forEach(input => {
            const key = status?.ok ? '' : validators[input.id](input.value);
            const show = touched.has(input.id);
            errors[input.id].textContent = show && key ? t(key) : '';
            input.classList.toggle('invalid', show && !!key);
            input.classList.toggle('valid', show && !key && !!signupForm);
            input.setAttribute('aria-invalid', String(show && !!key));
        });
        toggles.forEach(({ input, toggle }) => {
            toggle.textContent = t(input.type === 'password' ? 'show' : 'hide');
        });
        if (rulesList) {
            [...rulesList.children].forEach((li, i) => {
                li.textContent = t('rules')[i];
                li.classList.toggle('ok', PASSWORD_RULES[i](value('password')));
            });
        }
        message.textContent = status ? t(status.key) : '';
        message.style.color = status?.ok ? 'green' : 'red';
    }

    function finish(user, key) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        localStorage.setItem('loggedInUserName', user.name);
        status = { key, ok: true };
        form.querySelector('button[type="submit"]').disabled = true;
        render();
        setTimeout(() => { window.location.href = 'index.html'; }, 800);
    }

    form.addEventListener('submit', e => {
        e.preventDefault();
        status = null;
        fields.forEach(input => touched.add(input.id));
        const firstInvalid = fields.find(input => validators[input.id](input.value));
        if (firstInvalid) {
            status = { key: 'fix' };
            render();
            firstInvalid.focus();
            return;
        }

        try {
            const email = normalizeEmail(value('email'));
            const password = value('password');
            const users = getUsers();

            if (signupForm) {
                const user = {
                    name: value('username').trim(),
                    email,
                    phone: normalizePhone(value('phone')),
                    location: value('location').trim(),
                    password
                };
                users.push(user);
                localStorage.setItem('restaurantUsers', JSON.stringify(users));
                finish(user, 'created');
            } else {
                const user = users.find(u => u.email === email && u.password === password);
                if (user) return finish(user, 'signedIn');
                status = { key: 'wrong' };
                render();
            }
        } catch {
            status = { key: 'storage' };
            render();
        }
    });

    document.querySelector('.lang-btn')?.addEventListener('click', () => setTimeout(render));
    // Run after language.js has set <html lang>
    setTimeout(render);
});
