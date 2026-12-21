const {createElement}=require("react");
const {LinearCommunicationPhoneSlash}=require("../icons/LinearCommunicationPhoneSlash.cjs");
const styles={linear:LinearCommunicationPhoneSlash};
function PhoneSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneSlash=PhoneSlash;
