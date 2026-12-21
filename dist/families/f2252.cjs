const {createElement}=require("react");
const {LinearCommunicationMessageSquarePlus}=require("../icons/LinearCommunicationMessageSquarePlus.cjs");
const styles={linear:LinearCommunicationMessageSquarePlus};
function MessageSquarePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquarePlus=MessageSquarePlus;
