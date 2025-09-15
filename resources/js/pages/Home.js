import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const Home = () => {
    const styles = {
        container: {
            backgroundColor: '#FFFFFF',
            color: '#333333',
            minHeight: '100vh',
            padding: '2rem 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        },
        contentWrapper: {
            maxWidth: '1200px',
            width: '100%',
            padding: '0 1rem'
        },
        jumbotron: {
            backgroundColor: '#f8f9fa',
            border: 'none',
            borderLeft: '3px solid #FF0000',
            padding: '4rem',
            marginBottom: '2rem'
        },
        card: {
            backgroundColor: '#f8f9fa',
            border: 'none',
            borderBottom: '3px solid #FFD700',
            padding: '2rem',
            marginBottom: '2rem',
            transition: 'transform 0.3s ease'
        },
        title: {
            color: '#333333',
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '1.5rem',
            borderBottom: '2px solid #FF0000',
            paddingBottom: '0.5rem'
        },
        subtitle: {
            color: '#666666',
            fontSize: '1.2rem',
            marginBottom: '2rem',
            lineHeight: '1.6'
        },
        button: {
            backgroundColor: '#FF0000',
            color: '#FFFFFF',
            border: 'none',
            padding: '0.8rem 1.5rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease'
        },
        cardTitle: {
            color: '#FF0000',
            fontSize: '1.5rem',
            marginBottom: '1rem'
        },
        cardText: {
            color: '#333333',
            lineHeight: '1.6'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.contentWrapper}>
                <div className="row justify-content-center">
                    <div className="col-12">
                        <div style={styles.jumbotron}>
                            <h1 style={styles.title}>Welcome to Von's Website</h1>
                            <p style={styles.subtitle}>
                                Passionate developer, musician, and filmmaker.
                            </p>
                            <Button 
                                style={styles.button}
                                onMouseOver={(e) => e.target.style.backgroundColor = '#cc0000'}
                                onMouseOut={(e) => e.target.style.backgroundColor = '#FF0000'}
                            >
                                Explore
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="row">
                    {['Design', 'Development', 'Deploy'].map((title, index) => (
                        <div key={index} className="col-md-4">
                            <div 
                                style={styles.card}
                                onMouseOver={(e) => e.target.style.transform = 'translateY(-5px)'}
                                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                            >
                                <h3 style={styles.cardTitle}>{title}</h3>
                                <p style={styles.cardText}>
                                    Modern approach to {title.toLowerCase()}.
                                    Fresh and efficient solutions for your needs.
                                </p>
                                <Button 
                                    style={styles.button}
                                    onMouseOver={(e) => e.target.style.backgroundColor = '#cc0000'}
                                    onMouseOut={(e) => e.target.style.backgroundColor = '#FF0000'}
                                >
                                    Learn More
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;