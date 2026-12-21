const {createElement}=require("react");
const {LinearCommunicationMessageCircleShield}=require("../icons/LinearCommunicationMessageCircleShield.cjs");
const styles={linear:LinearCommunicationMessageCircleShield};
function MessageCircleShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleShield=MessageCircleShield;
