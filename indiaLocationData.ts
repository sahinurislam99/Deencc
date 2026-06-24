/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DistrictInfo {
  name: string;
  banglaName: string;
  latitude: number;
  longitude: number;
  areas?: string[];
}

export interface StateInfo {
  name: string;
  banglaName: string;
  latitude: number;
  longitude: number;
  districts: DistrictInfo[];
}

export interface UserLocation {
  country: string;
  state: string;
  district: string;
  area: string;
}

// Hierarchical location database of India (States, Districts, and Areas/Villages)
export const INDIA_LOCATION_DATA: StateInfo[] = [
  {
    name: "West Bengal",
    banglaName: "পশ্চিমবঙ্গ",
    latitude: 22.9868,
    longitude: 87.8550,
    districts: [
      {
        name: "Paschim Bardhaman",
        banglaName: "পশ্চিম বর্ধমান",
        latitude: 23.57,
        longitude: 87.26,
        areas: ["Arati Gram", "Patshaora", "Durgapur", "Andal", "Raniganj", "Kanksa"]
      },
      { name: "Kolkata", banglaName: "কলকাতা", latitude: 22.5726, longitude: 88.3639, areas: ["Kolkata Sadar", "Salt Lake", "Howrah Bridge Area", "Park Street"] },
      { name: "Howrah", banglaName: "হাওড়া", latitude: 22.5958, longitude: 88.2636, areas: ["Howrah Sadar", "Bally", "Uluberia", "Shibpur"] },
      { name: "North 24 Parganas", banglaName: "উত্তর ২৪ পরগনা", latitude: 22.7216, longitude: 88.4800, areas: ["Barasat", "Barrackpore", "Bidhannagar", "Basirhat"] },
      { name: "South 24 Parganas", banglaName: "দক্ষিণ ২৪ পরগনা", latitude: 22.1816, longitude: 88.6200, areas: ["Baruipur", "Alipore", "Diamond Harbour", "Canning"] },
      { name: "Purba Bardhaman", banglaName: "পূর্ব বর্ধমান", latitude: 23.2324, longitude: 87.8615, areas: ["Bardhaman Sadar", "Kalna", "Katwa", "Memari"] },
      { name: "Birbhum", banglaName: "বীরভূম", latitude: 23.9100, longitude: 87.5200, areas: ["Suri", "Bolpur", "Rampurhat", "Sainthia"] },
      { name: "Bankura", banglaName: "বাঁকুড়া", latitude: 23.2324, longitude: 87.0785, areas: ["Bankura Sadar", "Bishnupur", "Khatra"] },
      { name: "Purulia", banglaName: "পুরুলিয়া", latitude: 23.3322, longitude: 86.3659, areas: ["Purulia Sadar", "Raghunathpur", "Jhalda"] },
      { name: "Hooghly", banglaName: "হুগলী", latitude: 22.9010, longitude: 88.3930, areas: ["Chinsurah", "Chandannagar", "Serampore", "Arambagh"] },
      { name: "Nadia", banglaName: "নদীয়া", latitude: 23.4000, longitude: 88.5000, areas: ["Krishnanagar", "Kalyani", "Ranaghat", "Nabadwip"] },
      { name: "Murshidabad", banglaName: "মুর্শিদাবাদ", latitude: 24.1350, longitude: 88.2630, areas: ["Baharampur", "Jiaganj", "Lalgola", "Kandi"] },
      { name: "Malda", banglaName: "মালদা", latitude: 25.0108, longitude: 88.1411, areas: ["English Bazar", "Chanchal", "Kaliachak"] },
      { name: "Uttar Dinajpur", banglaName: "উত্তর দিনাজপুর", latitude: 25.6252, longitude: 87.8926, areas: ["Raiganj", "Islampur", "Kaliyaganj"] },
      { name: "Dakshin Dinajpur", banglaName: "দক্ষিণ দিনাজপুর", latitude: 25.2222, longitude: 88.2222, areas: ["Balurghat", "Gangarampur", "Buniadpur"] },
      { name: "Jalpaiguri", banglaName: "জলপাইগুড়ি", latitude: 26.5211, longitude: 88.7222, areas: ["Jalpaiguri Sadar", "Dhupguri", "Malbazar"] },
      { name: "Darjeeling", banglaName: "দার্জিলিং", latitude: 27.0410, longitude: 88.2627, areas: ["Darjeeling Town", "Kurseong", "Mirik"] },
      { name: "Kalimpong", banglaName: "কালিম্পং", latitude: 27.0600, longitude: 88.4700, areas: ["Kalimpong Sadar", "Gorubathan"] },
      { name: "Alipurduar", banglaName: "আলিপুরদুয়ার", latitude: 26.4919, longitude: 89.5271, areas: ["Alipurduar Sadar", "Falakata", "Jaigaon"] },
      { name: "Cooch Behar", banglaName: "কোচবিহার", latitude: 26.3248, longitude: 89.4435, areas: ["Cooch Behar Sadar", "Dinhata", "Tufanganj", "Mathabhanga"] },
      { name: "Purba Medinipur", banglaName: "পূর্ব মেদিনীপুর", latitude: 21.9000, longitude: 87.7700, areas: ["Tamluk", "Haldia", "Contai", "Digha"] },
      { name: "Paschim Medinipur", banglaName: "পশ্চিম মেদিনীপুর", latitude: 22.4250, longitude: 87.3200, areas: ["Medinipur Sadar", "Kharagpur", "Ghatal"] },
      { name: "Jhargram", banglaName: "ঝাড়গ্রাম", latitude: 22.4500, longitude: 86.9800, areas: ["Jhargram Sadar", "Gopiballavpur", "Belpahari"] }
    ]
  },
  {
    name: "Delhi",
    banglaName: "দিল্লি",
    latitude: 28.6139,
    longitude: 77.2090,
    districts: [
      { name: "New Delhi", banglaName: "নয়াদিল্লি", latitude: 28.6139, longitude: 77.2090, areas: ["Connaught Place", "Chanakyapuri", "Karol Bagh"] },
      { name: "North Delhi", banglaName: "উত্তর দিল্লি", latitude: 28.6811, longitude: 77.1328, areas: ["Model Town", "Narela", "Burari"] },
      { name: "South Delhi", banglaName: "দক্ষিণ দিল্লি", latitude: 28.4962, longitude: 77.1956, areas: ["Saket", "Hauz Khas", "Mehrauli"] },
      { name: "East Delhi", banglaName: "পূর্ব দিল্লি", latitude: 28.6282, longitude: 77.2911, areas: ["Preet Vihar", "Mayur Vihar", "Shahdara"] },
      { name: "West Delhi", banglaName: "পশ্চিম দিল্লি", latitude: 28.6675, longitude: 77.0673, areas: ["Rajouri Garden", "Punjabi Bagh", "Dwarka"] },
      { name: "Central Delhi", banglaName: "মধ্য দিল্লি", latitude: 28.6444, longitude: 77.2211, areas: ["Daryaganj", "Pahar Ganj", "Chandni Chowk"] },
      { name: "North East Delhi", banglaName: "উত্তর পূর্ব দিল্লি", latitude: 28.6944, longitude: 77.2611, areas: ["Seelampur", "Shahdara", "Yamuna Vihar"] },
      { name: "North West Delhi", banglaName: "উত্তর পশ্চিম দিল্লি", latitude: 28.7411, longitude: 77.0811, areas: ["Rohini", "Saraswati Vihar", "Pitampura"] },
      { name: "South East Delhi", banglaName: "দক্ষিণ পূর্ব দিল্লি", latitude: 28.5611, longitude: 77.2411, areas: ["Lajpat Nagar", "Kalkaji", "Def Col"] },
      { name: "South West Delhi", banglaName: "দক্ষিণ পশ্চিম দিল্লি", latitude: 28.5711, longitude: 77.0711, areas: ["Vasant Kunj", "Najafgarh", "Kapashera"] },
      { name: "Shahdara", banglaName: "শাহদরা", latitude: 28.6711, longitude: 77.3011, areas: ["Shahdara Sadar", "Seemapuri", "Dilshad Garden"] }
    ]
  },
  {
    name: "Uttar Pradesh",
    banglaName: "উত্তর প্রদেশ",
    latitude: 26.8467,
    longitude: 80.9462,
    districts: [
      { name: "Lucknow", banglaName: "লখনউ", latitude: 26.8467, longitude: 80.9462, areas: ["Hazratganj", "Alambagh", "Gomti Nagar"] },
      { name: "Kanpur Nagar", banglaName: "কানপুর নগর", latitude: 26.4499, longitude: 80.3319, areas: ["Kanpur Sadar", "Kalyanpur", "Jajmau"] },
      { name: "Agra", banglaName: "আগ্রা", latitude: 27.1767, longitude: 78.0081, areas: ["Agra Cantt", "Taj Ganj", "Sanjay Place"] },
      { name: "Varanasi", banglaName: "বারাণসী", latitude: 25.3176, longitude: 82.9739, areas: ["Gowdowlia", "Lanka", "Cantt Area"] },
      { name: "Prayagraj", banglaName: "প্রয়াগরাজ", latitude: 25.4358, longitude: 81.8463, areas: ["Civil Lines", "Katira", "Phaphamau"] },
      { name: "Ghaziabad", banglaName: "গাজিয়াবাদ", latitude: 28.6692, longitude: 77.4538, areas: ["Indirapuram", "Vaishali", "Vasundhara"] },
      { name: "Meerut", banglaName: "মিরাট", latitude: 28.9845, longitude: 77.7064, areas: ["Meerut Cantt", "Modipuram", "Shastri Nagar"] },
      { name: "Bareilly", banglaName: "বেরেলি", latitude: 28.3639, longitude: 78.4130, areas: ["Bareilly Sadar", "Izzatnagar", "Subhash Nagar"] },
      { name: "Aligarh", banglaName: "আলীগড়", latitude: 27.8974, longitude: 78.0880, areas: ["Civil Lines", "Aligarh Muslim University", "Tala Nagri"] },
      { name: "Gorakhpur", banglaName: "গোরখপুর", latitude: 26.7606, longitude: 83.3731, areas: ["Gorakhpur Sadar", "Golghar", "Cantt Area"] },
      { name: "Gautam Buddha Nagar", banglaName: "গৌতম বুদ্ধ নগর", latitude: 28.4744, longitude: 77.5030, areas: ["Noida", "Greater Noida", "Dadri"] },
      { name: "Ghaziabad", banglaName: "গাজিয়াবাদ", latitude: 28.6692, longitude: 77.4538, areas: ["Indirapuram", "Kavi Nagar", "Sanjay Nagar"] },
      { name: "Mathura", banglaName: "মথুরা", latitude: 27.4924, longitude: 77.6737, areas: ["Mathura Town", "Vrindavan", "Goverdhan"] },
      { name: "Ayodhya", banglaName: "অযোধ্যা", latitude: 26.7956, longitude: 82.1944, areas: ["Ayodhya Town", "Faizabad Sadar", "Rudauli"] },
      { name: "Jhansi", banglaName: "ঝাঁসি", latitude: 25.4484, longitude: 78.5685, areas: ["Jhansi Cantt", "Sipri Bazar", "Mauranipur"] },
      { name: "Moradabad", banglaName: "মুরাদাবাদ", latitude: 28.8351, longitude: 78.7744, areas: ["Moradabad Sadar", "Kanth", "Thakurdwara"] },
      { name: "Saharanpur", banglaName: "সাহারানপুর", latitude: 29.9680, longitude: 77.5552, areas: ["Saharanpur Town", "Deoband", "Gangoh"] },
      { name: "Muzaffarnagar", banglaName: "মুজাফফরনগর", latitude: 29.4727, longitude: 77.7085, areas: ["Muzaffarnagar Town", "Budhana", "Khatauli"] },
      { name: "Mirzapur", banglaName: "মির্জাপুর", latitude: 25.1333, longitude: 82.5644, areas: ["Mirzapur Sadar", "Chunar", "Lalganj"] },
      { name: "Jaunpur", banglaName: "জৌনপুর", latitude: 25.7464, longitude: 82.6837, areas: ["Jaunpur Sadar", "Shahganj", "Kerakat"] }
    ]
  },
  {
    name: "Bihar",
    banglaName: "বিহার",
    latitude: 25.0961,
    longitude: 85.3131,
    districts: [
      { name: "Patna", banglaName: "পাটনা", latitude: 25.5941, longitude: 85.1376, areas: ["Patna Sahib", "Kankarbagh", "Danapur", "Phulwari Sharif"] },
      { name: "Gaya", banglaName: "গয়া", latitude: 24.7914, longitude: 85.0002, areas: ["Gaya Sadar", "Bodh Gaya", "Sherghati"] },
      { name: "Muzaffarpur", banglaName: "মুজাফফরপুর", latitude: 26.1197, longitude: 85.3910, areas: ["Muzaffarpur Sadar", "Kanti", "Motipur"] },
      { name: "Bhagalpur", banglaName: "ভাগলপুর", latitude: 25.2425, longitude: 87.0145, areas: ["Bhagalpur Town", "Naugachhia", "Sultanganj"] },
      { name: "Darbhanga", banglaName: "দারভাঙ্গা", latitude: 26.1542, longitude: 85.8918, areas: ["Darbhanga Sadar", "Benipur", "Baheri"] },
      { name: "Purnia", banglaName: "পূর্ণিয়া", latitude: 25.7771, longitude: 87.4753, areas: ["Purnia Town", "Banmankhi", "Kasba"] },
      { name: "Saran", banglaName: "সারন", latitude: 25.8560, longitude: 84.8560, areas: ["Chhapra", "Sonepur", "Marhaura"] },
      { name: "Begusarai", banglaName: "বেগুসারাই", latitude: 25.4182, longitude: 86.1272, areas: ["Begusarai Sadar", "Teghra", "Barauni"] },
      { name: "Nalanda", banglaName: "নালন্দা", latitude: 25.2045, longitude: 85.5175, areas: ["Bihar Sharif", "Rajgir", "Hilsa"] },
      { name: "Katihar", banglaName: "কাটিহার", latitude: 25.5502, longitude: 87.5722, areas: ["Katihar Sadar", "Barsoi", "Manihari"] }
    ]
  },
  {
    name: "Maharashtra",
    banglaName: "মহারাষ্ট্র",
    latitude: 19.7515,
    longitude: 75.7139,
    districts: [
      { name: "Mumbai City", banglaName: "মুম্বই সিটি", latitude: 18.9690, longitude: 72.8210, areas: ["Colaba", "Dadar", "Byculla", "Marine Drive"] },
      { name: "Mumbai Suburban", banglaName: "মুম্বই শহরতলি", latitude: 19.0760, longitude: 72.8777, areas: ["Andheri", "Bandra", "Borivali", "Kurla"] },
      { name: "Pune", banglaName: "পুনে", latitude: 18.5204, longitude: 73.8567, areas: ["Shivajinagar", "Kothrud", "Hadapsar", "Hinjawadi"] },
      { name: "Nagpur", banglaName: "নাগপুর", latitude: 21.1458, longitude: 79.0882, areas: ["Nagpur Sadar", "Sitabuldi", "Kamptee"] },
      { name: "Thane", banglaName: "থানে", latitude: 19.2183, longitude: 72.9781, areas: ["Thane West", "Kalyan", "Dombivli", "Mira Road"] },
      { name: "Nashik", banglaName: "নাশিক", latitude: 19.9975, longitude: 73.7898, areas: ["Nashik Road", "Panchavati", "Deolali"] },
      { name: "Aurangabad", banglaName: "ঔরঙ্গাবাদ", latitude: 19.8762, longitude: 75.3433, areas: ["Aurangabad Town", "Chikhalthana", "Khuldabad"] },
      { name: "Kolhapur", banglaName: "কোলহাপুর", latitude: 16.7050, longitude: 74.2433, areas: ["Kolhapur Sadar", "Ichalkaranji", "Panhala"] },
      { name: "Amravati", banglaName: "অমরাবতী", latitude: 20.9374, longitude: 77.7796, areas: ["Amravati Town", "Badnera", "Achalpur"] },
      { name: "Solapur", banglaName: "সোলাপুর", latitude: 17.6599, longitude: 75.9064, areas: ["Solapur Town", "Pandharpur", "Barshi"] }
    ]
  },
  {
    name: "Karnataka",
    banglaName: "কর্ণাটক",
    latitude: 15.3173,
    longitude: 75.7139,
    districts: [
      { name: "Bengaluru Urban", banglaName: "বেঙ্গালুরু নগর", latitude: 12.9716, longitude: 77.5946, areas: ["Majestic", "Koramangala", "Indiranagar", "Whitefield"] },
      { name: "Mysuru", banglaName: "মহীশূর", latitude: 12.2958, longitude: 76.6394, areas: ["Mysuru Sadar", "Nanjangud", "Hunsur"] },
      { name: "Dharwad", banglaName: "ধরওয়াদ", latitude: 15.4589, longitude: 75.0078, areas: ["Hubli", "Dharwad Town", "Kalghatgi"] },
      { name: "Dakshina Kannada", banglaName: "দক্ষিণ কন্নড়", latitude: 12.9141, longitude: 74.8560, areas: ["Mangaluru", "Bantwal", "Puttur"] },
      { name: "Belagavi", banglaName: "বেলগাভি", latitude: 15.8497, longitude: 74.4977, areas: ["Belagavi Town", "Chikodi", "Gokak"] },
      { name: "Ballari", banglaName: "বল্লারি", latitude: 15.1394, longitude: 76.9214, areas: ["Ballari Town", "Hospet", "Sandur"] }
    ]
  },
  {
    name: "Tamil Nadu",
    banglaName: "তামিলনাড়ু",
    latitude: 11.1271,
    longitude: 78.6569,
    districts: [
      { name: "Chennai", banglaName: "চেন্নাই", latitude: 13.0827, longitude: 80.2707, areas: ["T Nagar", "Adyar", "Mylapore", "Tambaram"] },
      { name: "Coimbatore", banglaName: "কোয়েম্বাটুর", latitude: 11.0168, longitude: 76.9558, areas: ["Gandhipuram", "RS Puram", "Peelamedu"] },
      { name: "Madurai", banglaName: "মাদুরাই", latitude: 9.9252, longitude: 78.1198, areas: ["Madurai Junction", "Anna Nagar", "Thiruparankundram"] },
      { name: "Tiruchirappalli", banglaName: "তিরুচিরাপল্লী", latitude: 10.7905, longitude: 78.7047, areas: ["Trichy Town", "Srirangam", "Lalgudi"] },
      { name: "Salem", banglaName: "সালেম", latitude: 11.6643, longitude: 78.1460, areas: ["Salem Town", "Attur", "Mettur"] },
      { name: "Vellore", banglaName: "ভেলোর", latitude: 12.9165, longitude: 79.1325, areas: ["Vellore Town", "Katpadi", "Ambur"] }
    ]
  },
  {
    name: "Telangana",
    banglaName: "তেলেঙ্গানা",
    latitude: 18.1124,
    longitude: 79.0193,
    districts: [
      { name: "Hyderabad", banglaName: "হায়দরাবাদ", latitude: 17.3850, longitude: 78.4867, areas: ["Charminar", "Gachibowli", "Secunderabad", "Banjara Hills"] },
      { name: "Warangal", banglaName: "ওয়ারাঙ্গল", latitude: 18.0000, longitude: 79.5800, areas: ["Hanamkonda", "Kazipet", "Warangal Sadar"] },
      { name: "Nizamabad", banglaName: "নিজামাবাদ", latitude: 18.6725, longitude: 78.0941, areas: ["Nizamabad Town", "Armoor", "Bodhan"] },
      { name: "Khammam", banglaName: "খাম্মাম", latitude: 17.2473, longitude: 80.1514, areas: ["Khammam Sadar", "Madhira", "Wyra"] }
    ]
  },
  {
    name: "Gujarat",
    banglaName: "গুজরাট",
    latitude: 22.2587,
    longitude: 71.1924,
    districts: [
      { name: "Ahmedabad", banglaName: "আহমেদাবাদ", latitude: 23.0225, longitude: 72.5714, areas: ["Maninagar", "Navrangpura", "Satellite", "Sabarmati"] },
      { name: "Surat", banglaName: "সুরাট", latitude: 21.1702, longitude: 72.8311, areas: ["Varachha", "Adajan", "Athwa Lines", "Rander"] },
      { name: "Vadodara", banglaName: "ভাদোদরা", latitude: 22.3072, longitude: 73.1812, areas: ["Alkapuri", "Sayajigunj", "Fatehgunj"] },
      { name: "Rajkot", banglaName: "রাজকোট", latitude: 22.3039, longitude: 70.8022, areas: ["Rajkot Sadar", "Yagnik Road", "Kalawad Road"] },
      { name: "Gandhinagar", banglaName: "গান্ধীনগর", latitude: 23.2156, longitude: 72.6369, areas: ["Sector 21", "Sector 11", "Infocity"] }
    ]
  },
  {
    name: "Rajasthan",
    banglaName: "রাজস্থান",
    latitude: 27.3913,
    longitude: 73.4326,
    districts: [
      { name: "Jaipur", banglaName: "জয়পুর", latitude: 26.9124, longitude: 75.7873, areas: ["C-Scheme", "Malviya Nagar", "Mansarovar", "Pink City"] },
      { name: "Jodhpur", banglaName: "যোধপুর", latitude: 26.2389, longitude: 73.0243, areas: ["Sardarpura", "Shastri Nagar", "Mandore"] },
      { name: "Udaipur", banglaName: "উদয়পুর", latitude: 24.5854, longitude: 73.7125, areas: ["Hiran Magri", "Lake Palace Area", "Fatehpura"] },
      { name: "Kota", banglaName: "কোটা", latitude: 25.1825, longitude: 75.8369, areas: ["Vigyan Nagar", "Talwandi", "Dadabari"] },
      { name: "Ajmer", banglaName: "আজমীর", latitude: 26.4498, longitude: 74.6399, areas: ["Dargah Shareef Area", "Vaishali Nagar", "Pushkar"] }
    ]
  },
  {
    name: "Kerala",
    banglaName: "কেরালা",
    latitude: 10.8505,
    longitude: 76.2711,
    districts: [
      { name: "Thiruvananthapuram", banglaName: "তিরুঅনন্তপুরম", latitude: 8.5241, longitude: 76.9366, areas: ["Palayam", "Kovalam", "Kazhakkoottam"] },
      { name: "Ernakulam", banglaName: "এরনাকুলাম", latitude: 9.9816, longitude: 76.2999, areas: ["Kochi", "Aluva", "Muvattupuzha", "Fort Kochi"] },
      { name: "Kozhikode", banglaName: "কালিকট", latitude: 11.2588, longitude: 75.7804, areas: ["Calicut Beach", "Mavoor Road", "Farook College"] },
      { name: "Thrissur", banglaName: "ত্রিশূর", latitude: 10.5276, longitude: 76.2144, areas: ["Round East", "Guruvayur", "Irinjalakuda"] }
    ]
  },
  {
    name: "Madhya Pradesh",
    banglaName: "মধ্যপ্রদেশ",
    latitude: 22.9734,
    longitude: 78.6569,
    districts: [
      { name: "Bhopal", banglaName: "ভোপাল", latitude: 23.2599, longitude: 77.4126, areas: ["Arera Colony", "MP Nagar", "Kolar"] },
      { name: "Indore", banglaName: "ইন্দোর", latitude: 22.7196, longitude: 75.8577, areas: ["Vijay Nagar", "Palasia", "Rajwada"] },
      { name: "Gwalior", banglaName: "গোয়ালিয়র", latitude: 26.2183, longitude: 78.1828, areas: ["Lashkar", "Morar", "Thatipur"] },
      { name: "Jabalpur", banglaName: "জবলপুর", latitude: 23.1815, longitude: 79.9864, areas: ["Civil Lines", "Wright Town", "Madan Mahal"] }
    ]
  },
  {
    name: "Punjab",
    banglaName: "পাঞ্জাব",
    latitude: 31.1471,
    longitude: 75.3412,
    districts: [
      { name: "Amritsar", banglaName: "অমৃতসর", latitude: 31.6340, longitude: 74.8723, areas: ["Golden Temple Area", "Ranjit Avenue", "Lawrence Road"] },
      { name: "Ludhiana", banglaName: "লুধিয়ানা", latitude: 30.9010, longitude: 75.8573, areas: ["Sarabha Nagar", "Model Town", "Ferozepur Road"] },
      { name: "Jalandhar", banglaName: "জলন্ধর", latitude: 31.3260, longitude: 75.5762, areas: ["Model Town", "Jalandhar Cantt", "Civil Lines"] },
      { name: "Patiala", banglaName: "পাতিয়ালা", latitude: 30.3398, longitude: 76.3869, areas: ["Patiala Sadar", "Nabha", "Samana"] }
    ]
  },
  {
    name: "Haryana",
    banglaName: "হরিয়ানা",
    latitude: 29.0588,
    longitude: 76.0856,
    districts: [
      { name: "Gurugram", banglaName: "গুরুগ্রাম", latitude: 28.4595, longitude: 77.0266, areas: ["DLF Phase 3", "Sohna Road", "Sector 14"] },
      { name: "Faridabad", banglaName: "ফরিদাবাদ", latitude: 28.4089, longitude: 77.3178, areas: ["Sector 15", "Ballabhgarh", "NIT"] },
      { name: "Ambala", banglaName: "আম্বালা", latitude: 30.3782, longitude: 76.7767, areas: ["Ambala Cantt", "Ambala City", "Naraingarh"] },
      { name: "Panipat", banglaName: "পানিপথ", latitude: 29.3909, longitude: 76.9635, areas: ["Model Town", "Industrial Area", "Samalkha"] }
    ]
  },
  {
    name: "Jammu and Kashmir",
    banglaName: "জম্মু ও কাশ্মীর",
    latitude: 33.7782,
    longitude: 76.5762,
    districts: [
      { name: "Srinagar", banglaName: "শ্রীনগর", latitude: 34.0837, longitude: 74.7973, areas: ["Lal Chowk", "Dal Lake Area", "Hazratbal", "Nishat"] },
      { name: "Jammu", banglaName: "জম্মু", latitude: 32.7266, longitude: 74.8570, areas: ["Gandhi Nagar", "Trikuta Nagar", "Janipur"] },
      { name: "Anantnag", banglaName: "অনন্তনাগ", latitude: 33.7311, longitude: 75.1481, areas: ["Anantnag Town", "Bijbehara", "Pahalgam"] },
      { name: "Baramulla", banglaName: "বারামুল্লা", latitude: 34.2028, longitude: 74.3436, areas: ["Baramulla Town", "Sopore", "Gulmarg"] }
    ]
  },
  {
    name: "Assam",
    banglaName: "আসাম",
    latitude: 26.2006,
    longitude: 92.9376,
    districts: [
      { name: "Kamrup Metropolitan", banglaName: "কামরূপ মেট্রোপলিটন", latitude: 26.1445, longitude: 91.7362, areas: ["Guwahati Sadar", "Dispur", "Maligaon"] },
      { name: "Cachar", banglaName: "কাছাড়", latitude: 24.8333, longitude: 92.7789, areas: ["Silchar", "Lakhipur", "Sonai"] },
      { name: "Dibrugarh", banglaName: "ডিব্রুগড়", latitude: 27.4728, longitude: 94.9120, areas: ["Dibrugarh Town", "Chabua", "Naharkatia"] },
      { name: "Jorhat", banglaName: "যোরহাট", latitude: 26.7509, longitude: 94.2037, areas: ["Jorhat Sadar", "Mariani", "Titabor"] }
    ]
  },
  {
    name: "Andhra Pradesh",
    banglaName: "অন্ধ্র প্রদেশ",
    latitude: 15.9129,
    longitude: 79.7400,
    districts: [
      { name: "Visakhapatnam", banglaName: "বিশাখাপত্তনম", latitude: 17.6868, longitude: 83.2185, areas: ["Vizag Beach", "Gajuwaka", "MVP Colony"] },
      { name: "Vijayawada / NTR", banglaName: "বিজয়ওয়াড়া", latitude: 16.5062, longitude: 80.6480, areas: ["Benz Circle", "One Town", "Governorpet"] },
      { name: "Chittoor", banglaName: "চিত্তুর", latitude: 13.2172, longitude: 79.1003, areas: ["Chittoor Town", "Tirupati", "Madanapalle"] }
    ]
  },
  {
    name: "Odisha",
    banglaName: "ওড়িশা",
    latitude: 20.9517,
    longitude: 85.0985,
    districts: [
      { name: "Khurda", banglaName: "খুরদা", latitude: 20.1885, longitude: 85.6200, areas: ["Bhubaneswar", "Khurda Town", "Jatni"] },
      { name: "Cuttack", banglaName: "কটক", latitude: 20.4625, longitude: 85.8792, areas: ["Chandi Chhak", "Link Road", "Choudwar"] },
      { name: "Puri", banglaName: "পুরী", latitude: 19.8134, longitude: 85.8312, areas: ["Jagannath Temple Area", "Grand Road", "Konark"] }
    ]
  },
  {
    name: "Jharkhand",
    banglaName: "ঝাড়খণ্ড",
    latitude: 23.6102,
    longitude: 85.2799,
    districts: [
      { name: "Ranchi", banglaName: "রাঁচি", latitude: 23.3441, longitude: 85.3096, areas: ["Lalpur", "Doranda", "Morabadi", "Kanke"] },
      { name: "East Singhbhum", banglaName: "পূর্ব সিংভূম", latitude: 22.8046, longitude: 86.2029, areas: ["Jamshedpur", "Ghatshila", "Sakchi"] },
      { name: "Dhanbad", banglaName: "ধানবাদ", latitude: 23.7957, longitude: 86.4304, areas: ["Dhanbad Town", "Jharia", "Sindri"] }
    ]
  },
  {
    name: "Chhattisgarh",
    banglaName: "ছত্তিশগড়",
    latitude: 21.2787,
    longitude: 81.8661,
    districts: [
      { name: "Raipur", banglaName: "রায়পুর", latitude: 21.2514, longitude: 81.6296, areas: ["Raipur Sadar", "Naya Raipur", "Tatibandh"] },
      { name: "Durg", banglaName: "দুর্গ", latitude: 21.1904, longitude: 81.2849, areas: ["Bhilai Steel Plant Area", "Durg Sadar", "Patand"] }
    ]
  },
  {
    name: "Uttarakhand",
    banglaName: "উত্তরাখণ্ড",
    latitude: 30.0668,
    longitude: 79.0193,
    districts: [
      { name: "Dehradun", banglaName: "দেরাদুন", latitude: 30.3165, longitude: 78.0322, areas: ["Rajpur Road", "Mussoorie", "Rishikesh", "Clock Tower"] },
      { name: "Haridwar", banglaName: "হরিদ্বারের", latitude: 29.9457, longitude: 78.1642, areas: ["Har Ki Pauri", "Roorkee", "Kankhal"] }
    ]
  },
  {
    name: "Himachal Pradesh",
    banglaName: "হিমাচল প্রদেশ",
    latitude: 31.1048,
    longitude: 77.1734,
    districts: [
      { name: "Shimla", banglaName: "শিমলা", latitude: 31.1048, longitude: 77.1734, areas: ["The Mall Road", "Sanjauli", "Chhota Shimla"] },
      { name: "Kangra", banglaName: "কাংড়া", latitude: 32.1001, longitude: 76.2700, areas: ["Dharamshala", "McLeod Ganj", "Palampur"] }
    ]
  },
  {
    name: "Goa",
    banglaName: "গোয়া",
    latitude: 15.2993,
    longitude: 74.1240,
    districts: [
      { name: "North Goa", banglaName: "উত্তর গোয়া", latitude: 15.4989, longitude: 73.8278, areas: ["Panaji", "Mapusa", "Calangute"] },
      { name: "South Goa", banglaName: "দক্ষিণ গোয়া", latitude: 15.2736, longitude: 73.9582, areas: ["Margao", "Vasco da Gama", "Ponda"] }
    ]
  },
  {
    name: "Tripura",
    banglaName: "ত্রিপুরা",
    latitude: 23.9408,
    longitude: 91.9882,
    districts: [
      { name: "West Tripura", banglaName: "পশ্চিম ত্রিপুরা", latitude: 23.8315, longitude: 91.2868, areas: ["Agartala Sadar", "Ranirbazar", "Katlamara"] },
      { name: "Unakoti", banglaName: "উনকোটি", latitude: 24.2343, longitude: 92.1567, areas: ["Kailasahar", "Kumarghat"] }
    ]
  },
  {
    name: "Sikkim",
    banglaName: "সিকিম",
    latitude: 27.5330,
    longitude: 88.5122,
    districts: [
      { name: "East Sikkim", banglaName: "পূর্ব সিকিম", latitude: 27.3222, longitude: 88.6122, areas: ["Gangtok", "Singtam", "Rongli"] }
    ]
  },
  {
    name: "Meghalaya",
    banglaName: "মেঘালয়",
    latitude: 25.4670,
    longitude: 91.3662,
    districts: [
      { name: "East Khasi Hills", banglaName: "পূর্ব খাসি পাহাড়", latitude: 25.5788, longitude: 91.8822, areas: ["Shillong", "Sohra / Cherrapunji", "Mawsynram"] }
    ]
  },
  {
    name: "Manipur",
    banglaName: "মণিপুর",
    latitude: 24.6637,
    longitude: 93.9063,
    districts: [
      { name: "Imphal West", banglaName: "ইম্ফল পশ্চিম", latitude: 24.8174, longitude: 93.9368, areas: ["Imphal Town", "Lamsang", "Patsoi"] }
    ]
  },
  {
    name: "Nagaland",
    banglaName: "নাগাল্যান্ড",
    latitude: 26.1584,
    longitude: 94.5624,
    districts: [
      { name: "Kohima", banglaName: "কোহিমা", latitude: 25.6751, longitude: 94.1086, areas: ["Kohima Sadar", "Tseminyu", "Chiephobozou"] }
    ]
  },
  {
    name: "Mizoram",
    banglaName: "মিজোরাম",
    latitude: 23.1645,
    longitude: 92.9376,
    districts: [
      { name: "Aizawl", banglaName: "আইজল", latitude: 23.7271, longitude: 92.7176, areas: ["Aizawl Sadar", "Darlawn", "Sairang"] }
    ]
  },
  {
    name: "Arunachal Pradesh",
    banglaName: "অরুণাচল প্রদেশ",
    latitude: 28.2180,
    longitude: 94.7278,
    districts: [
      { name: "Papum Pare", banglaName: "পাপুম পারে", latitude: 27.1004, longitude: 93.6166, areas: ["Itanagar", "Yupia", "Naharlagun"] }
    ]
  },
  {
    name: "Puducherry",
    banglaName: "পুদুচেরি",
    latitude: 11.9416,
    longitude: 79.8083,
    districts: [
      { name: "Puducherry", banglaName: "পুদুচেরি", latitude: 11.9416, longitude: 79.8083, areas: ["Puducherry Town", "Ozhukarai", "Ariyankuppam"] }
    ]
  },
  {
    name: "Chandigarh",
    banglaName: "চণ্ডীগড়",
    latitude: 30.7333,
    longitude: 76.7794,
    districts: [
      { name: "Chandigarh", banglaName: "চণ্ডীগড়", latitude: 30.7333, longitude: 76.7794, areas: ["Sector 17", "Sector 35", "Manimajra"] }
    ]
  },
  {
    name: "Ladakh",
    banglaName: "লাদাখ",
    latitude: 34.1526,
    longitude: 77.5771,
    districts: [
      { name: "Leh", banglaName: "লেহ", latitude: 34.1526, longitude: 77.5771, areas: ["Leh Town", "Chushul", "Nubra"] },
      { name: "Kargil", banglaName: "কার্গিল", latitude: 34.5539, longitude: 76.1349, areas: ["Kargil Town", "Drass", "Zanskar"] }
    ]
  },
  {
    name: "Andaman and Nicobar Islands",
    banglaName: "আন্দামান ও নিকোবর দ্বীপপুঞ্জ",
    latitude: 11.7401,
    longitude: 92.6586,
    districts: [
      { name: "South Andaman", banglaName: "দক্ষিণ আন্দামান", latitude: 11.6234, longitude: 92.7265, areas: ["Port Blair", "Ferrargunj", "Havelock Island"] }
    ]
  },
  {
    name: "Lakshadweep",
    banglaName: "লাক্ষাদ্বীপ",
    latitude: 10.5667,
    longitude: 72.6417,
    districts: [
      { name: "Lakshadweep", banglaName: "লাক্ষাদ্বীপ", latitude: 10.5667, longitude: 72.6417, areas: ["Kavaratti", "Agatti", "Minicoy", "Amini"] }
    ]
  },
  {
    name: "Dadra and Nagar Haveli and Daman and Diu",
    banglaName: "দাদরা ও নগর হাভেলি এবং দমন ও দিউ",
    latitude: 20.3974,
    longitude: 72.8328,
    districts: [
      { name: "Daman", banglaName: "দমন", latitude: 20.3974, longitude: 72.8328, areas: ["Daman Town", "Bhimtal"] }
    ]
  }
];

// Calculate prayer times for any location in India using latitude/longitude (Karachi Standard, Fajr 18, Isha 18)
export function getIndiaPrayerTimes(
  date: Date, 
  latitude: number, 
  longitude: number, 
  asrMethod: 'shafi' | 'hanafi' = 'shafi'
) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // 1. Julian Date
  let A = Math.floor(year / 100);
  let B = Math.floor(A / 4);
  let C = 2 - A + B;
  let E = Math.floor(365.25 * (year + 4716));
  let F = Math.floor(30.6001 * (month + 1));
  let jd = C + day + E + F - 1524.5;

  const d_julian = jd - 2451545.0; // Days since J2000.0

  // 2. Solar coordinates
  const g = (357.529 + 0.98560028 * d_julian) * Math.PI / 180;
  const q = 280.459 + 0.98564736 * d_julian;
  const L = ((q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) % 360) * Math.PI / 180;

  // Obliquity of Ecliptic
  const e = (23.439 - 0.00000036 * d_julian) * Math.PI / 180;

  // Solar Declination
  const dec = Math.asin(Math.sin(e) * Math.sin(L));

  // Right Ascension
  let ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  if (ra < 0) ra += 2 * Math.PI;

  // Equation of Time (EoT) in hours
  const q_rad = (q % 360) * Math.PI / 180;
  let eot = (q_rad - ra) * 12 / Math.PI;
  while (eot < -1) eot += 24;
  while (eot > 1) eot -= 24;

  // 3. Solar Transit (Noon / Dhuhr)
  // Standard timezone is UTC+5.5 (Indian Standard Time)
  const timezone = 5.5; 
  const noon_utc = 12 - longitude / 15 - eot;
  const noon_local = noon_utc + timezone;

  // Convert angles to radians
  const latRad = latitude * Math.PI / 180;

  // Helper to compute hour angle from altitude
  const getHourAngle = (alt: number) => {
    const val = (Math.sin(alt) - Math.sin(latRad) * Math.sin(dec)) / (Math.cos(latRad) * Math.cos(dec));
    if (val > 1) return 0; // never rises
    if (val < -1) return Math.PI; // never sets
    return Math.acos(val);
  };

  // 4. Sunrise and Sunset (altitude -0.833 degrees below horizon)
  const sunriseAlt = -0.833 * Math.PI / 180;
  const sunriseH = getHourAngle(sunriseAlt);
  const sunriseHours = noon_local - (sunriseH * 12 / Math.PI);
  const sunsetHours = noon_local + (sunriseH * 12 / Math.PI);

  // 5. Fajr (altitude -18 degrees below horizon)
  const fajrAlt = -18 * Math.PI / 180;
  const fajrH = getHourAngle(fajrAlt);
  const fajrHours = noon_local - (fajrH * 12 / Math.PI);

  // 6. Isha (altitude -18 degrees below horizon)
  const ishaAlt = -18 * Math.PI / 180;
  const ishaH = getHourAngle(ishaAlt);
  const ishaHours = noon_local + (ishaH * 12 / Math.PI);

  // 7. Asr (shadow factor 1 for Shafi'i/Standard, 2 for Hanafi)
  const shadowFactor = asrMethod === 'hanafi' ? 2 : 1;
  const diffAngle = Math.abs(latRad - dec);
  const asrAlt = Math.atan(1 / (shadowFactor + Math.tan(diffAngle)));
  const asrH = getHourAngle(asrAlt);
  const asrHours = noon_local + (asrH * 12 / Math.PI);

  // 8. Maghrib is Sunset plus precaution (we add 2 minutes, i.e., 2/60 hours)
  const maghribHours = sunsetHours + 2 / 60;

  const formatTime = (decimalHours: number) => {
    let totalMinutes = Math.round(decimalHours * 60);
    // Handle midnight wraps
    totalMinutes = (totalMinutes + 1440) % 1440;
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    
    const hStr = hours.toString().padStart(2, '0');
    const mStr = mins.toString().padStart(2, '0');
    return `${hStr}:${mStr}`;
  };

  return {
    fajr: formatTime(fajrHours),
    sunrise: formatTime(sunriseHours),
    dhuhr: formatTime(noon_local), // Noon is exact Dhuhr
    asr: formatTime(asrHours),
    maghrib: formatTime(maghribHours),
    isha: formatTime(ishaHours),
  };
}
