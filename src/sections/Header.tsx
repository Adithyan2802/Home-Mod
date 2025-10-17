const Header = () => {
    return (
        <header className="absolute top-0 left-0 w-full z-20 bg-transparent">
            <div className="flex items-center justify-center md:justify-start w-full">
                <img
                    src="/images/logo.svg"
                    width={100}
                    height={50}
                    alt="logo"
                    className="object-contain"
                />
            </div>
        </header>
    );
};
export default Header;