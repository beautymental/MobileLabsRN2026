import {Stack,Redirect} from 'expo-router';
import {useAuth} from '../../context/AuthContext';
export default function Layout(){const {user,loading}=useAuth();if(loading)return null;if(!user)return <Redirect href="/login"/>;return <Stack screenOptions={{headerShown:false}}/>}
