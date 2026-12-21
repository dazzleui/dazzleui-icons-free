const {createElement}=require("react");
const {LinearCommunicationMessageCircleRefresh}=require("../icons/LinearCommunicationMessageCircleRefresh.cjs");
const styles={linear:LinearCommunicationMessageCircleRefresh};
function MessageCircleRefresh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleRefresh=MessageCircleRefresh;
