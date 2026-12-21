const {createElement}=require("react");
const {LinearCommunicationPhoneCallAlt1}=require("../icons/LinearCommunicationPhoneCallAlt1.cjs");
const styles={linear:LinearCommunicationPhoneCallAlt1};
function PhoneCallAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneCallAlt1=PhoneCallAlt1;
