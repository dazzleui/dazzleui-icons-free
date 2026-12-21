import {createElement} from "react";
import {LinearCommunicationMessageSquareDots} from "../icons/LinearCommunicationMessageSquareDots.js";
const styles={linear:LinearCommunicationMessageSquareDots};
function MessageSquareDots({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareDots};
