const {createElement}=require("react");
const {LinearCommunicationMailBookmark}=require("../icons/LinearCommunicationMailBookmark.cjs");
const styles={linear:LinearCommunicationMailBookmark};
function MailBookmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailBookmark=MailBookmark;
