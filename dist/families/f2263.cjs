const {createElement}=require("react");
const {LinearCommunicationPhoneCall}=require("../icons/LinearCommunicationPhoneCall.cjs");
const styles={linear:LinearCommunicationPhoneCall};
function PhoneCall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneCall=PhoneCall;
