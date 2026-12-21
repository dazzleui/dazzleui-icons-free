const {createElement}=require("react");
const {LinearCommunicationMessageSquareLines}=require("../icons/LinearCommunicationMessageSquareLines.cjs");
const styles={linear:LinearCommunicationMessageSquareLines};
function MessageSquareLines({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareLines=MessageSquareLines;
