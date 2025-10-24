document.addEventListener('DOMContentLoaded', () => {
    const healthFundSelect = document.getElementById('healthFundSelect');
    const supplementaryInsuranceSelect = document.getElementById('supplementaryInsuranceSelect');
    const checkBenefitsBtn = document.getElementById('checkBenefitsBtn');
    const benefitsResult = document.getElementById('benefitsResult');

    // אובייקט המכיל את כל המידע על קופות החולים והביטוחים
    const healthFundData = {
        clalit: {
            name: 'כללית',
            logo: '../img/clalit-logo.png', // נתיב ללוגו של כללית
            color: '#337ab7', // צבע רקע ללוגו
            plans: {
                mooshlam: {
                    name: 'כללית מושלם',
                    benefits: [
                        'החזר של עד 75% מעלות המשקפיים לילדים עד גיל 18 (עד תקרה מסוימת).',
                        'הנחות מיוחדות על מגוון רחב של מסגרות ועדשות.',
                        'בדיקת ראייה ללא עלות אצל אופטומטריסט מורשה.',
                    ],
                    link: 'https://www.clalit.org.il/he/medical/medications/Pages/spectacles_lenses.aspx'
                },
                platinum: {
                    name: 'כללית פלטינום',
                    benefits: [
                        'החזר מוגדל של עד 90% מעלות המשקפיים לילדים (עד תקרה גבוהה יותר).',
                        'הטבות נוספות על עדשות מיוחדות וטיפולים משלימים.',
                        'בדיקת ראייה תקופתית ללא עלות.',
                    ],
                    link: 'https://www.clalit.org.il/he/medical/medications/Pages/spectacles_lenses.aspx'
                }
            }
        },
        maccabi: {
            name: 'מכבי',
            logo: '../img/maccabi-logo.png', // נתיב ללוגו של מכבי
            color: '#008080',
            plans: {
                gold: {
                    name: 'מכבי זהב',
                    benefits: [
                        'השתתפות עצמית מופחתת ברכישת משקפי ראייה לילדים עד גיל 18.',
                        'מבצעים בלעדיים לחברי מכבי זהב באופטיקות בהסדר.',
                        'בדיקת ראייה לילדים מגיל 7 ללא עלות במרפאות מכבי.',
                    ],
                    link: 'https://www.maccabi4u.co.il/785-he/Maccabi.aspx'
                },
                sheli: {
                    name: 'מכבי שלי',
                    benefits: [
                        'החזר כספי משמעותי יותר או השתתפות עצמית נמוכה במיוחד.',
                        'הטבות על מותגי יוקרה ועדשות מתקדמות.',
                        'ייעוץ אופטומטרי אישי והתאמה ראשונית ללא עלות.',
                    ],
                    link: 'https://www.maccabi4u.co.il/785-he/Maccabi.aspx'
                }
            }
        },
        meuhedet: {
            name: 'מאוחדת',
            logo: '../img/meuhedet-logo.png', // נתיב ללוגו של מאוחדת
            color: '#e3051b',
            plans: {
                adif: {
                    name: 'מאוחדת עדיף',
                    benefits: [
                        'הטבה על רכישת זוג משקפיים ראשון לילדים עד גיל 18.',
                        'הנחות על זוג משקפיים נוסף באותה שנת ביטוח.',
                        'בדיקת ראייה תקופתית במסגרת הקופה.',
                    ],
                    link: 'https://www.meuhedet.co.il/benefits/optical'
                },
                sia: {
                    name: 'מאוחדת שיא',
                    benefits: [
                        'השתתפות נרחבת יותר ברכישת משקפי ראייה, כולל עדשות מיוחדות.',
                        'הטבות על ציפויים וטיפולי אנטי-רפלקס.',
                        'ייעוץ מקצועי וליווי אופטומטרי מתמשך.',
                    ],
                    link: 'https://www.meuhedet.co.il/benefits/optical'
                }
            }
        },
        leumit: {
            name: 'לאומית',
            logo: '../img/leumit-logo.png', // נתיב ללוגו של לאומית
            color: '#a020f0',
            plans: {
                zahav: {
                    name: 'לאומית זהב',
                    benefits: [
                        'החזר על משקפי ראייה לילדים ונוער עד גיל 18.',
                        'הטבות על מסגרות אופנתיות ועמידות לילדים.',
                        'בדיקת ראייה ללא עלות בהפניית רופא.',
                    ],
                    link: 'https://www.leumit.co.il/articles/714'
                },
                sia: {
                    name: 'לאומית שיא',
                    benefits: [
                        'השתתפות גבוהה יותר ברכישת משקפי ראייה לילדים, כולל מקרים מורכבים.',
                        'הטבות על מגוון אביזרים נלווים למשקפיים.',
                        'גישה מהירה לבדיקות ראייה והתאמת עדשות.',
                    ],
                    link: 'https://www.leumit.co.il/articles/714'
                }
            }
        }
    };

    // פונקציה לעדכון אפשרויות הביטוח המשלים בהתאם לקופת החולים שנבחרה
    function updateSupplementaryInsuranceOptions() {
        const selectedFund = healthFundSelect.value;
        supplementaryInsuranceSelect.innerHTML = '<option value="">-- בחרו ביטוח --</option>'; // איפוס אפשרויות
        supplementaryInsuranceSelect.disabled = true; // נטרול עד לבחירת קופה

        if (selectedFund && healthFundData[selectedFund]) {
            const plans = healthFundData[selectedFund].plans;
            for (const planKey in plans) {
                const option = document.createElement('option');
                option.value = planKey;
                option.textContent = plans[planKey].name;
                supplementaryInsuranceSelect.appendChild(option);
            }
            supplementaryInsuranceSelect.disabled = false; // הפעלת בחירת הביטוח
        }
    }

    // פונקציה להצגת ההטבות
    function showBenefits() {
        const selectedFund = healthFundSelect.value;
        const selectedPlan = supplementaryInsuranceSelect.value;

        benefitsResult.innerHTML = ''; // איפוס תוצאות קודמות
        benefitsResult.classList.remove('error'); // הסרת עיצוב שגיאה

        if (!selectedFund || !selectedPlan) {
            benefitsResult.innerHTML = '<p class="initial-message">אנא בחרו קופת חולים וביטוח משלים.</p>';
            benefitsResult.classList.add('error');
            return;
        }

        const fund = healthFundData[selectedFund];
        const plan = fund.plans[selectedPlan];

        if (fund && plan) {
            const fundNameElement = document.createElement('h3');
            fundNameElement.textContent = `הטבות ללקוחות ${fund.name} - ${plan.name}:`;
            benefitsResult.appendChild(fundNameElement);

            const benefitsList = document.createElement('ul');
            plan.benefits.forEach(benefitText => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `<span class="benefit-icon">&#10003;</span> ${benefitText}`;
                benefitsList.appendChild(listItem);
            });
            benefitsResult.appendChild(benefitsList);

            // כפתור להזמנת תור/למידע נוסף
            const scheduleBtn = document.createElement('a');
            scheduleBtn.href = "../html/contact.html"; // או דף הזמנת תור אם קיים
            scheduleBtn.className = "schedule-appointment-btn";
            scheduleBtn.textContent = "להזמנת תור בדיקת ראייה";
            benefitsResult.appendChild(scheduleBtn);

            const learnMoreLink = document.createElement('p');
            learnMoreLink.innerHTML = `<a href="${plan.link}" target="_blank" style="color: #1dcece; text-decoration: none; font-size:0.9em; margin-top:10px; display:block;">למידע נוסף באתר ${fund.name}</a>`;
            benefitsResult.appendChild(learnMoreLink);

        } else {
            benefitsResult.innerHTML = '<p class="initial-message">לא נמצאו הטבות עבור הבחירה. אנא ודאו את פרטי הביטוח.</p>';
            benefitsResult.classList.add('error');
        }
    }

    // אירועים
    healthFundSelect.addEventListener('change', updateSupplementaryInsuranceOptions);
    checkBenefitsBtn.addEventListener('click', showBenefits);

    // אתחול ראשוני
    updateSupplementaryInsuranceOptions(); // מנטרל את בחירת הביטוח המשלים בהתחלה
});