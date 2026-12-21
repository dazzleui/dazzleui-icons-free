const {createElement}=require("react");
const {LinearCommunicationMessageCirclePlus}=require("../icons/LinearCommunicationMessageCirclePlus.cjs");
const styles={linear:LinearCommunicationMessageCirclePlus};
function MessageCirclePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCirclePlus=MessageCirclePlus;
