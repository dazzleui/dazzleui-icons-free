const {createElement}=require("react");
const {LinearCommunicationInboxStar}=require("../icons/LinearCommunicationInboxStar.cjs");
const styles={linear:LinearCommunicationInboxStar};
function InboxStar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxStar=InboxStar;
