const {createElement}=require("react");
const {LinearCommunicationMailOpenAlt}=require("../icons/LinearCommunicationMailOpenAlt.cjs");
const styles={linear:LinearCommunicationMailOpenAlt};
function MailOpenAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenAlt=MailOpenAlt;
