import React from 'react'
import { PropsWithChildren } from 'react'
import Icon from '@react-native-vector-icons/fontawesome'


type  IconsProps  = PropsWithChildren<{
 name:string; 
}>
 
const Icons = ({name}: IconsProps) => {

   
   
   switch (name) {
    case 'circle':
       return <Icon name='circle-o' size={38} 
       color={'#1E90FF'}/>
      break;
   
    case 'cross':
       return <Icon name='times' size={38}
       color={'#FF1744'}/>
      break;
   
    default:
      return <Icon name='rocket' size={38}
      color={'#B0BEC5'}/>
      break;
   }


}

export default Icons
