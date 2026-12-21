const {createElement}=require("react");
const {LinearCommunicationMessageSquareSearch}=require("../icons/LinearCommunicationMessageSquareSearch.cjs");
const styles={linear:LinearCommunicationMessageSquareSearch};
function MessageSquareSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareSearch=MessageSquareSearch;
