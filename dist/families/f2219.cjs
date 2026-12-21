const {createElement}=require("react");
const {LinearCommunicationMessageCircleInfo}=require("../icons/LinearCommunicationMessageCircleInfo.cjs");
const styles={linear:LinearCommunicationMessageCircleInfo};
function MessageCircleInfo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleInfo=MessageCircleInfo;
