const {createElement}=require("react");
const {LinearCommunicationPhoneIncoming}=require("../icons/LinearCommunicationPhoneIncoming.cjs");
const styles={linear:LinearCommunicationPhoneIncoming};
function PhoneIncoming({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneIncoming=PhoneIncoming;
