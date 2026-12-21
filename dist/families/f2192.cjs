const {createElement}=require("react");
const {LinearCommunicationMailOpenCheck}=require("../icons/LinearCommunicationMailOpenCheck.cjs");
const styles={linear:LinearCommunicationMailOpenCheck};
function MailOpenCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenCheck=MailOpenCheck;
