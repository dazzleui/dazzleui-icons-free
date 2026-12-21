import {createElement} from "react";
import {LinearCommunicationMessageSquareRefresh} from "../icons/LinearCommunicationMessageSquareRefresh.js";
const styles={linear:LinearCommunicationMessageSquareRefresh};
function MessageSquareRefresh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareRefresh};
