import {createElement} from "react";
import {LinearCommunicationMessageCircleNotification} from "../icons/LinearCommunicationMessageCircleNotification.js";
const styles={linear:LinearCommunicationMessageCircleNotification};
function MessageCircleNotification({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleNotification};
