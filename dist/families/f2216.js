import {createElement} from "react";
import {LinearCommunicationMessageCircleExclamation} from "../icons/LinearCommunicationMessageCircleExclamation.js";
const styles={linear:LinearCommunicationMessageCircleExclamation};
function MessageCircleExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleExclamation};
