import { Routes, Route, Navigate } from 'react-router-dom'
import MuteButton from './components/MuteButton'
import Landing from './pages/dragonstone/Landing'
import NameEntry from './pages/dragonstone/NameEntry'
import HouseSelect from './pages/dragonstone/HouseSelect'
import AvatarSelect from './pages/dragonstone/AvatarSelect'
import IntroCutscene from './pages/dragonstone/IntroCutscene'
import StagePage from './pages/dragonstone/StagePage'
import Finale from './pages/dragonstone/Finale'
import RequireOnboarding from './components/RequireOnboarding'
import RequireStageAccess from './components/RequireStageAccess'
import RequireFinaleAccess from './components/RequireFinaleAccess'
import PasswordGate from './pages/dragonpit/PasswordGate'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/onboarding/name" element={<NameEntry />} />
        <Route
          path="/onboarding/house"
          element={
            <RequireOnboarding require="name">
              <HouseSelect />
            </RequireOnboarding>
          }
        />
        <Route
          path="/onboarding/avatar"
          element={
            <RequireOnboarding require="house">
              <AvatarSelect />
            </RequireOnboarding>
          }
        />
        <Route
          path="/onboarding/intro"
          element={
            <RequireOnboarding require="avatar">
              <IntroCutscene />
            </RequireOnboarding>
          }
        />
        <Route
          path="/stage/:stageId"
          element={
            <RequireOnboarding require="avatar">
              <RequireStageAccess>
                <StagePage />
              </RequireStageAccess>
            </RequireOnboarding>
          }
        />
        <Route
          path="/finale"
          element={
            <RequireOnboarding require="avatar">
              <RequireFinaleAccess>
                <Finale />
              </RequireFinaleAccess>
            </RequireOnboarding>
          }
        />
        <Route path="/dragonpit" element={<PasswordGate />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <MuteButton />
    </>
  )
}
