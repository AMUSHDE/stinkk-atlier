import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getJournalEntry } from '../../../lib/api';
import { LoadingScreen } from '../../../components/layout/LoadingScreen';
import { Footer } from '../../../components/layout/Footer';

const JournalEntryPage = () => {
  const router = useRouter();
  const { slug } = router.query;
  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      const fetchEntry = async () => {
        const data = await getJournalEntry(slug);
        setEntry(data);
        setLoading(false);
      };
      fetchEntry();
    }
  }, [slug]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!entry) {
    return <div>Journal entry not found.</div>;
  }

  return (
    <div className="journal-entry">
      <h1 className="entry-title">{entry.title}</h1>
      <div className="entry-content" dangerouslySetInnerHTML={{ __html: entry.content }} />
      <Footer />
    </div>
  );
};

export default JournalEntryPage;