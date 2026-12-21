import {createElement} from "react";
import {LinearCommunicationMessageCircleLock} from "../icons/LinearCommunicationMessageCircleLock.js";
const styles={linear:LinearCommunicationMessageCircleLock};
function MessageCircleLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleLock};
