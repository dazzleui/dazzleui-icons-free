const {createElement}=require("react");
const {LinearCommunicationMailSearch}=require("../icons/LinearCommunicationMailSearch.cjs");
const styles={linear:LinearCommunicationMailSearch};
function MailSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailSearch=MailSearch;
