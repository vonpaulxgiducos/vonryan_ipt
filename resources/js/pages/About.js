import React from 'react';

const About = () => {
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
        heading: {
            color: '#333333',
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '2rem',
            borderBottom: '2px solid #FF0000',
            textAlign: 'center',
            paddingBottom: '0.5rem'
        },
        card: {
            backgroundColor: '#f8f9fa',
            border: 'none',
            borderLeft: '3px solid #FF0000',
            padding: '2rem',
            marginBottom: '2rem'
        },
        sideCard: {
            backgroundColor: '#f8f9fa',
            border: 'none',
            borderBottom: '3px solid #FFD700',
            padding: '1.5rem',
            marginBottom: '2rem'
        },
        cardTitle: {
            color: '#FF0000',
            fontSize: '1.5rem',
            marginBottom: '1rem'
        },
        cardText: {
            color: '#333333',
            lineHeight: '1.6'
        },
        list: {
            listStyle: 'none',
            padding: 0,
            margin: 0
        },
        listItem: {
            color: '#333333',
            padding: '0.5rem 0',
            borderBottom: '1px solid #dee2e6'
        },
        highlight: {
            color: '#FF0000',
            fontWeight: '500'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.contentWrapper}>
                <h1 style={styles.heading}>About Me</h1>

                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div style={styles.card}>
                            <h2 style={styles.cardTitle}>My Story</h2>
                            <p style={styles.cardText}>
                                A passionate developer focused on creating minimalist and effective digital solutions.
                                Specializing in modern web development with an eye for design and functionality.
                            </p>
                            <p style={styles.cardText}>
                                Combining technical expertise with creative problem-solving to build seamless user experiences.
                                Every project is an opportunity to innovate and push boundaries.
                            </p>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div style={styles.sideCard}>
                            <h3 style={styles.cardTitle}>Quick Facts</h3>
                            <ul style={styles.list}>
                                <li style={styles.listItem}><span style={styles.highlight}>Experience:</span> 5+ Years</li>
                                <li style={styles.listItem}><span style={styles.highlight}>Location:</span> Philippines</li>
                                <li style={styles.listItem}><span style={styles.highlight}>Focus:</span> Full Stack Development</li>
                            </ul>
                        </div>

                        <div style={styles.sideCard}>
                            <h3 style={styles.cardTitle}>Skills</h3>
                            <ul style={styles.list}>
                                <li style={styles.listItem}>Frontend Development</li>
                                <li style={styles.listItem}>Backend Architecture</li>
                                <li style={styles.listItem}>UI/UX Design</li>
                                <li style={styles.listItem}>Database Management</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;