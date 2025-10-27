import { Award, Users, TrendingUp, Clock } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-8">Kurumsal</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">Hakkımızda</h2>
          <p className="text-gray-600 mb-4">
            2009 yılından bu yana sigorta sektöründe faaliyet göstermekteyiz. Müşteri memnuniyetini 
            ön planda tutan yaklaşımımız ve profesyonel ekibimizle, sigorta ihtiyaçlarınıza en uygun 
            çözümleri sunuyoruz.
          </p>
          <p className="text-gray-600">
            Tüm sigorta şirketleri ile çalışarak, size en uygun ve en avantajlı poliçeleri bulmak için 
            buradayız. 15 yıllık tecrübemiz ve 12.000'den fazla mutlu müşterimizle güvenle hizmet 
            vermeye devam ediyoruz.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Neden Biz?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <Award className="h-8 w-8 text-blue-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">Güvenilir Hizmet</h3>
                <p className="text-gray-600 text-sm">15 yıllık tecrübe ve binlerce mutlu müşteri</p>
              </div>
            </div>
            <div className="flex items-start">
              <Users className="h-8 w-8 text-blue-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">Profesyonel Ekip</h3>
                <p className="text-gray-600 text-sm">Uzman danışmanlarımızla her zaman yanınızdayız</p>
              </div>
            </div>
            <div className="flex items-start">
              <TrendingUp className="h-8 w-8 text-blue-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">En İyi Fiyatlar</h3>
                <p className="text-gray-600 text-sm">
                  Tüm şirketleri karşılaştırarak en uygun teklifi sunuyoruz
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <Clock className="h-8 w-8 text-blue-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">Hızlı İşlem</h3>
                <p className="text-gray-600 text-sm">
                  Online sistemimizle anında poliçe ve hasar takibi
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;