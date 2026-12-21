const {createElement}=require("react");
const {LinearCommunicationMailCheck}=require("../icons/LinearCommunicationMailCheck.cjs");
const styles={linear:LinearCommunicationMailCheck};
function MailCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailCheck=MailCheck;
