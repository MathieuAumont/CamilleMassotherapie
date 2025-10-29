import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

interface Massage {
  id: string;
  title: string;
  image: string;
  description: string;
  duration: string;
  price: string;
}

interface TypeMassageProps {
  massageId?: string; // Prop optionnelle pour passer l'ID directement
}

function TypeMassage({ massageId }: TypeMassageProps) {
  const { typeId } = useParams();
  const [massage, setMassage] = useState<Massage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Utiliser massageId en prop ou typeId depuis l'URL
  const currentMassageId = massageId || typeId;

  useEffect(() => {
    const fetchMassage = async () => {
      try {
        setLoading(true);
        const response = await fetch('/massages.json');
        
        if (!response.ok) {
          throw new Error('Erreur lors du chargement des données');
        }
        
        const data = await response.json();
        const foundMassage = data.massages.find((m: Massage) => m.id === currentMassageId);
        
        if (foundMassage) {
          setMassage(foundMassage);
        } else {
          setError('Service non trouvé');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        console.error('Erreur lors du fetch:', err);
      } finally {
        setLoading(false);
      }
    };

    if (currentMassageId) {
      fetchMassage();
    }
  }, [currentMassageId]);

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Chargement...</h1>
      </div>
    );
  }

  if (error || !massage) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Erreur</h1>
        <p>{error || 'Service non trouvé'}</p>
      </div>
    );
  }

  return (
    <div className="type-massage">
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2>{massage.title}</h2>
        <img 
            src={massage.image} 
            alt={massage.title}
            style={{ 
            width: '100%', 
            maxWidth: '500px', 
            height: '300px', 
            objectFit: 'cover',
            borderRadius: '10px',
            marginBottom: '2rem'
            }}
        />
        <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{massage.description}</p>
        <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
            <p><strong>Durée:</strong> {massage.duration}</p>
            <p><strong>Prix:</strong> {massage.price}</p>
            <Link to="/rendez-vous">
              <div className='bouton-massage'>
                <button >
                    Prendre un rendez-vous
                </button>
              </div>
            </Link> 
        </div>
        </div>
    </div>
  );
}

export default TypeMassage;