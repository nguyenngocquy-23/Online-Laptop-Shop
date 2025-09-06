import React from 'react';
import styles from '../../styles/blog.module.css';

const Blog: React.FC = () => {
  return (
    <section className={styles.container} id="blog">
      <h2 className={styles.title}>Latest Blog Posts</h2>
      <div className={styles.post}>
        <h3 className={styles.postTitle}>Top Laptops in 2025</h3>
        <p>Discover the best laptops of the year for every budget and need.</p>
      </div>
      <div className={styles.post}>
        <h3 className={styles.postTitle}>Laptop Maintenance Tips</h3>
        <p>Learn how to extend the lifespan of your device.</p>
      </div>
    </section>
  );
};

export default Blog;
