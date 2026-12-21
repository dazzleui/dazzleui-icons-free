const {createElement}=require("react");
const {LinearCommunicationMessageCircleList}=require("../icons/LinearCommunicationMessageCircleList.cjs");
const styles={linear:LinearCommunicationMessageCircleList};
function MessageCircleList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleList=MessageCircleList;
