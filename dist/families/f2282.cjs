const {createElement}=require("react");
const {LinearCommunicationPhoneXmarkAlt}=require("../icons/LinearCommunicationPhoneXmarkAlt.cjs");
const styles={linear:LinearCommunicationPhoneXmarkAlt};
function PhoneXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneXmarkAlt=PhoneXmarkAlt;
