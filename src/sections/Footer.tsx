const Footer = () => {
    return (
        <footer className="bg-p1 text-white px-6 py-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
                    <ul className="text-sm text-gray-300 space-y-1">
                        <li>Email: <a href="mailto:info@homemod.com.au" className="hover:underline">info@homemod.com.au</a>
                        </li>
                        <li>Phone: <a href="tel:+61406204116" className="hover:underline">+61 406 204 116</a></li>
                    </ul>
                </div>

                {/* Office Address */}
                <div className="text-right">
                    <h3 className="text-lg font-semibold mb-2">Located At</h3>
                    <p className="text-sm text-gray-300">
                        <a href="https://maps.app.goo.gl/aksLZ8dbcDtK1AFz7"
                           className="hover:underline"
                           target="_blank">
                            Campbelltown, Sydney<br/>NSW 2560<br/>
                        Australia
                        </a>
                    </p>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-600 my-6"></div>

            {/* Bottom */}
            <div
                className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center text-sm text-gray-400">
                <p>&copy; {new Date().getFullYear()} HomeMod. All rights reserved.</p>
            </div>
        </footer>
    )
}
export default Footer
