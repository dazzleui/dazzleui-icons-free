const {createElement}=require("react");
const {LinearCommunicationPhoneIncomingAlt}=require("../icons/LinearCommunicationPhoneIncomingAlt.cjs");
const styles={linear:LinearCommunicationPhoneIncomingAlt};
function PhoneIncomingAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneIncomingAlt=PhoneIncomingAlt;
