EMAIL_DOMAIN = "students.cram.example"

# Exemplar students. Names are made up; emails use a reserved-style fake domain.
STUDENTS = [
    ("Alex", "Smith"), ("Alana", "Mossman"), ("Bree", "Ongley"),
    ("Lucy", "Usher-Clarke"), ("Julyan", "Mangalino"), ("Charles", "Richmond"),
    ("Annabella", "Jaramillo"), ("Emily", "Oliver"), ("Cindy", "Trac"),
    ("Lara", "Tindall"), ("Miranda", "Miney"), ("Emily", "Oliver"),
    ("Mateo", "Garcia"), ("Isla", "Campbell"), ("Arjun", "Patel"),
    ("Chloe", "Dubois"), ("Jack", "Taylor"), ("Leila", "Haddad"),
    ("Samuel", "Lee"), ("Ruby", "Anderson"), ("Kofi", "Mensah"),
    ("Emily", "Wilson"), ("Dev", "Singh"), ("Grace", "Thompson"),
    ("Tom", "Nowak"), ("Yuki", "Sato"), ("Harper", "Martin"),
    ("Omar", "Farouk"), ("Ava", "Murphy"), ("Ben", "Cohen"),
    ("Nadia", "Ivanova"), ("Finn", "Walker"), ("Jasmine", "Tran"),
    ("Callum", "Reid"), ("Elena", "Petrova"), ("Ravi", "Menon"),
    ("Mia", "Scott"), ("Hugo", "Laurent"), ("Tessa", "Nel"),
    ("Wei", "Zhang"), ("Poppy", "Evans"), ("Andre", "Santos"),
    ("Sienna", "Clarke"), ("Kai", "Moana"), ("Lucy", "Hughes"),
    ("Dmitri", "Volkov"), ("Bella", "Fraser"), ("Amarah", "Okafor"),
    ("Anika", "Rao"), ("Max", "Fischer"), ("Shawn", "Hammer")
]


def clean(part):
    return "".join(ch for ch in part.lower() if ch.isalpha())


def build_email(first, last):
    return f"{clean(first)}.{clean(last)}@{EMAIL_DOMAIN}"


def student_number(index):
    return f"{2200000 + index * 4129:08d}"
