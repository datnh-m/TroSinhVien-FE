import Header from './HeaderGuest';
import Footer from './FooterGuest';

const LayoutGuest = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <div style={{ position: 'sticky', top: 0, zIndex: 1000 }}>
                <Header />
            </div>
            <main>{children}</main>
            <Footer />
        </>
    );
};

export default LayoutGuest;
