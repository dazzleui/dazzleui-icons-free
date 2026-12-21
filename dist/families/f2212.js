import {createElement} from "react";
import {LinearCommunicationMessageCircleChartLines} from "../icons/LinearCommunicationMessageCircleChartLines.js";
const styles={linear:LinearCommunicationMessageCircleChartLines};
function MessageCircleChartLines({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleChartLines};
