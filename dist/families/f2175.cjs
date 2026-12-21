const {createElement}=require("react");
const {LinearCommunicationMailAlt3}=require("../icons/LinearCommunicationMailAlt3.cjs");
const styles={linear:LinearCommunicationMailAlt3};
function MailAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailAlt3=MailAlt3;
