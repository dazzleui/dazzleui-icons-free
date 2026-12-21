const {createElement}=require("react");
const {LinearCommunicationPhoneOutgoingAlt}=require("../icons/LinearCommunicationPhoneOutgoingAlt.cjs");
const styles={linear:LinearCommunicationPhoneOutgoingAlt};
function PhoneOutgoingAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneOutgoingAlt=PhoneOutgoingAlt;
