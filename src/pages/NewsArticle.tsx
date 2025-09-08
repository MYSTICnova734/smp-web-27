import { useParams } from 'react-router-dom';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar, ArrowLeft } from "lucide-react";
import { Link } from 'react-router-dom';

// Define article content type
interface ArticleContent {
  title: string;
  date: string;
  image: string;
  content: JSX.Element;
  instagramLink: string;
}

const NewsArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  
  // Define content for each article
  const articles: Record<string, ArticleContent> = {
    'independence-day': {
      title: "Independence Day Celebration",
      date: "15 Aug 2025",
      image: "/smp_imgs/independence-day.JPG",
      content: (
        <>
          <p className="mb-4">
            Independence Day at PES was an occasion of jubilation. Our celebrations filled us with patriotism and a sense of duty. It was a grand tribute to our nation's spirit of freedom and unity.
          </p>
          <p className="mb-4">
            We began the day with a ceremonial flag hoisting. Esteemed guests and our Chancellor, Prof. Jawahar Doreswamy, gave inspiring speeches. They emphasized on the importance of social responsibility and nationality.
          </p>
          <p className="mb-4">
            We celebrated our history and culture with riveting performances by the Performing Arts Department. Their traditional dances and soulful songs left the audience enthralled and with a spirit of pride for our country.
          </p>
        </>
      ),
      instagramLink: "https://www.instagram.com/p/DMfjGrrypkV/"
    },
    'donation-drive': {
      title: "Extensive Donation Drive",
      date: "10 Jun 2025",
      image: "/smp_imgs/donation-drive.jpg",
      content: (
        <>
          <p className="mb-4">
            The Samarpana Team organized an extensive Donation Drive to spread goodwill. We dedicated ourselves to support underprivileged communities and promote social responsibility.
          </p>
          <p className="mb-4">
            We engaged with residents of fifteen orphanages and two old-age homes to foster a sense of care and connection. We provided over two thousand T-shirts to all the children and elderly individuals.
          </p>
          <p className="mb-4">
            Through the drive, we showed our team's commitment to humanitarian values and meaningful impact. The drive filled everyone with happiness and compassion.
          </p>
        </>
      ),
      instagramLink: "https://www.instagram.com/p/DNZqTn8yCT5/"
    },
    'veeron-ki-rakhi': {
      title: "Veeron ki Rakhi Celebration",
      date: "30 Jul 2025",
      image: "/smp_imgs/veeron-ki-rakhi.png",
      content: (
        <>
          <p className="mb-4">
            PES celebrated Veeron Ki Rakhi to honor the sacrifices by our brave soldiers. We aimed to celebrate the spirit of Raksha Bandhan with the nation's protectors.
          </p>
          <p className="mb-4">
            Dignitaries like our Registrar and Dean of Student Affairs wrote heartfelt messages. The postcards were also written by faculty members, staff and security personnel. Over five hundred students also wrote heartfelt messages in the postcards.
          </p>
          <p className="mb-4">
            Everyone poured their love, unwavering support and respect in these letters. The letters were rife with emotions, blessings and support towards our brave hearts. This event fostered a sense of patriotism in our hearts and pride in our armed forces.
          </p>
        </>
      ),
      instagramLink: "https://www.instagram.com/p/DNI73AQyEar/"
    }
  };
  
  // Get the current article
  const article = articles[slug || ''];
  
  if (!article) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-28 md:py-32">
          <h1 className="text-3xl font-bold">Article not found</h1>
          <Link to="/" className="inline-flex items-center gap-2 text-primary mt-4">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-accent/5">
      <Header />
      
      <main className="container mx-auto px-4 py-28 md:py-32">
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          
          {/* Article header */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold mb-4">
            {article.title}
          </h1>
          
          <div className="flex items-center text-sm text-muted-foreground mb-8">
            <Calendar className="h-4 w-4 mr-1" />
            {article.date}
          </div>
          
          {/* Featured image */}
          <div className="aspect-video rounded-lg overflow-hidden mb-8">
            <img 
              src={article.image} 
              alt={article.title} 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Article content */}
          <div className="prose prose-lg max-w-none">
            {article.content}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NewsArticle;
