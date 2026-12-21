const {createElement}=require("react");
const {LinearCommunicationMessageCircleSearch}=require("../icons/LinearCommunicationMessageCircleSearch.cjs");
const styles={linear:LinearCommunicationMessageCircleSearch};
function MessageCircleSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleSearch=MessageCircleSearch;
