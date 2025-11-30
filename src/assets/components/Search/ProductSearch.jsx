import { useState, useRef, useEffect } from "react";
import styles from './ProductSearch.module.css';

const popularSearches = [
    "футболка",
    "свитшот",
    "сертификат",
    "куртка",
    "детская футболка",
    "подарочный сертификат",
    "штаны спортивные",
    "сертификат на 1000 рублей",
    "шапка",
    "брелок"
];

const ProductSearch = ({ onSearch, productsCount }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const searchRef = useRef(null);

    
    const safeOnSearch = (query) => {
        if (typeof onSearch === 'function') {
            onSearch(query);
        } else {
            console.log('Search query:', query);
            
        }
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchQuery(value);
        safeOnSearch(value);
        
        
        if (value && !isSearchOpen) {
            setIsSearchOpen(true);
        }
    };

    const handleSearchClick = () => {
        setIsSearchOpen(true);
    };

    const handleFocus = () => {
        setIsSearchOpen(true);
    };

    const handleCloseSearch = () => {
        setIsSearchOpen(false);
        setSearchQuery("");
        safeOnSearch("");
    };

    const handlePopularSearch = (query) => {
        setSearchQuery(query);
        safeOnSearch(query);
        setIsSearchOpen(false);
    };

    const clearSearch = () => {
        setSearchQuery("");
        safeOnSearch("");
        setIsSearchOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsSearchOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className={styles.searchSection} ref={searchRef}>
            <div className={styles.searchContainer}>
                <input
                    type = "text"
                    placeholder = "Найти товары"
                    value = {searchQuery}
                    onChange = {handleSearchChange}
                    onClick = {handleSearchClick}
                    onFocus = {handleFocus}
                    className = {styles.searchInput}
                />
                {searchQuery && (
                    <button
                        onClick={clearSearch}
                        className={styles.clearButton}
                        title="Очистить поиск"
                    >
                        ×
                    </button>
                )}
            </div>

            {isSearchOpen && (
                <div className={styles.searchDropdown}>
                    <div className={styles.dropdownHeader}>
                        <span className={styles.dropdownTitle}>Часто ищут</span>
                        <button
                            onClick={handleCloseSearch}
                            className={styles.closeButton}
                        >
                            ✕ Закрыть
                        </button>
                    </div>

                    <div className={styles.popularSearches}>
                        {popularSearches.map((search, index) => (
                            <div
                                key={index}
                                className={styles.popularSearchItem}
                                onClick={() => handlePopularSearch(search)}
                            >
                                <span className={styles.searchBullet}>•</span>
                                <span className={styles.searchText}>{search}</span>
                            </div>
                        ))}
                    </div>

                    <div className={styles.tgChannel}>
                        <span>наш tg-канал</span>
                    </div>
                </div>
            )}

            {searchQuery && (
                <div className={styles.searchResults}>
                    Найдено товаров: {productsCount || 0}
                </div>
            )}
        </div>
    );
};

export default ProductSearch;