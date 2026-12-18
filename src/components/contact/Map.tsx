import type {ReactElement} from 'react'
import {useNavigate} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {GoogleMap, LoadScript, Marker} from '@react-google-maps/api'
import {useColorScheme} from '@mui/material/styles'

import './Map.scss'
import markerIconUrl from '#assets/images/marker.svg'
import {ROUTE} from '#utils/constants'
import MAP_STYLES, {DARK_MAP_STYLES} from '#styles/map'

export default function Map(): ReactElement {
  const {t, i18n} = useTranslation()
  const navigate = useNavigate()
  const {colorScheme} = useColorScheme()

  const handleMarkerClick = (): void | Promise<void> => navigate(ROUTE.about)

  const mapOptions = {
    disableDefaultUI: true,
    styles: colorScheme === 'dark' ? DARK_MAP_STYLES : MAP_STYLES,
  }

  return (
    <div className="Map">
      <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_API_KEY}>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={initialCenter}
          zoom={11}
          options={mapOptions}
        >
          <Marker
            key={i18n.language}
            position={initialCenter}
            title={`${t('contact.marker')} 🏠`}
            icon={markerIcon}
            onClick={handleMarkerClick}
          />
        </GoogleMap>
      </LoadScript>
    </div>
  )
}

const containerStyle = {
  width: '100%',
  height: '100%',
}

const initialCenter = {
  lat: -36.792836,
  lng: 174.6605093,
}

const markerIcon = {url: markerIconUrl}
