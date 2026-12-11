import {Redirect} from 'expo-router';
import {useAuth} from '../context/AuthContext';
export default function Index(){const {user,loading}=useAuth();return loading?null:<Redirect href={user?'/profile':'/login'}/>}
