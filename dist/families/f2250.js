import {createElement} from "react";
import {LinearCommunicationMessageSquareNotification} from "../icons/LinearCommunicationMessageSquareNotification.js";
const styles={linear:LinearCommunicationMessageSquareNotification};
function MessageSquareNotification({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareNotification};
