const {createElement}=require("react");
const {LinearCommunicationPhoneOutgoing}=require("../icons/LinearCommunicationPhoneOutgoing.cjs");
const styles={linear:LinearCommunicationPhoneOutgoing};
function PhoneOutgoing({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneOutgoing=PhoneOutgoing;
