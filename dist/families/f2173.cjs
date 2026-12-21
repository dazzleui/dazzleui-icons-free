const {createElement}=require("react");
const {LinearCommunicationMailAlt1}=require("../icons/LinearCommunicationMailAlt1.cjs");
const styles={linear:LinearCommunicationMailAlt1};
function MailAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailAlt1=MailAlt1;
