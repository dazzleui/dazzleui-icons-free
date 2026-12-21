const {createElement}=require("react");
const {LinearCommunicationMailOpenAlt1}=require("../icons/LinearCommunicationMailOpenAlt1.cjs");
const styles={linear:LinearCommunicationMailOpenAlt1};
function MailOpenAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenAlt1=MailOpenAlt1;
