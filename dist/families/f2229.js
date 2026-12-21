import {createElement} from "react";
import {LinearCommunicationMessageCircleRefresh} from "../icons/LinearCommunicationMessageCircleRefresh.js";
const styles={linear:LinearCommunicationMessageCircleRefresh};
function MessageCircleRefresh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleRefresh};
