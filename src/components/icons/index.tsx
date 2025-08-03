import React from 'react';
import { FaUser, FaCog, FaBars, FaTimes, FaExclamationTriangle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaHome, FaInfoCircle } from 'react-icons/fa';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';

export const ProfileIcon = () => <FaUser className="h-5 w-5" />;
export const SettingsIcon = () => <FaCog className="h-5 w-5" />;
export const MenuIcon = () => <MdChevronLeft className="h-6 w-6" />;
export const MenuIconRight = () => <MdChevronRight className="h-6 w-6" />;
export const HamburgerIcon = () => <FaBars className="h-6 w-6" />;
export const CloseIcon = () => <FaTimes className="h-6 w-6" />;
export const WarningIcon = () => <FaExclamationTriangle className="h-5 w-5 text-yellow-400" />;
export const EmailIcon = () => <FaEnvelope className="h-5 w-5 mr-3 text-blue-500" />;
export const PhoneIcon = () => <FaPhone className="h-5 w-5 mr-3 text-blue-500" />;
export const LocationIcon = () => <FaMapMarkerAlt className="h-5 w-5 mr-3 text-blue-500" />;
export const HomeIcon = () => <FaHome className="h-5 w-5" />;
export const AboutIcon = () => <FaInfoCircle className="h-5 w-5" />;
export const ContactIcon = () => <FaEnvelope className="h-5 w-5" />; 