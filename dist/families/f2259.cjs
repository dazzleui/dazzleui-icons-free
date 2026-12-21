const {createElement}=require("react");
const {LinearCommunicationPhoneAlt}=require("../icons/LinearCommunicationPhoneAlt.cjs");
const styles={linear:LinearCommunicationPhoneAlt};
function PhoneAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneAlt=PhoneAlt;
