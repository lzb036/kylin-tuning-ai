<template>

    <div class="main">
        <div class="base-info">
            <div class="head">基础信息</div>
            <div class="base-info-box">
                <span class="text">类型:</span>
                <span class="value">{{ obj.磁盘.磁盘数据[0].类型 }}</span>
            </div>
            <div class="base-info-box">
                <span class="text">挂载点:</span>
                <span class="value">/</span>
            </div>
            <div class="base-info-box">
                <span class="text">可用:</span>
                <span class="value">{{ (obj.磁盘.磁盘数据[0].空闲/1024/1024/1024).toFixed(2) }}G</span>
                ,
                <span class="text">共:</span>
                <span class="value">{{ (obj.磁盘.磁盘数据[0].总量/1024/1024/1024).toFixed(2) }}G</span>
            </div>
            <div class="base-info-box">
                <span class="text">已用:</span>
                <span class="value">{{ (obj.磁盘.磁盘数据[0].已用/1024/1024/1024).toFixed(2) }}G</span>
            </div>
        </div>

        <el-collapse v-model="activeNames">
            <el-collapse-item title="其他信息" name="1">
                <el-table
                    :data="tableData"
                    style="width: 100%"
                    :show-header="false">
                    <el-table-column
                        prop="date"
                        label="日期"
                        width="100">
                    </el-table-column>
                    <el-table-column
                        prop="name"
                        label="姓名"
                        width="100">
                    </el-table-column>
                    <el-table-column
                        prop="address"
                        label="地址">
                    </el-table-column>
                </el-table>
            </el-collapse-item>
        </el-collapse>
    </div>

    

</template>

<script>
export default {
    props:{
        obj:{
            type:Object
        }
    },
    data(){
        return{
            activeNames: [],
            tableData: []
        }
    },

}
</script>

<style scoped>
.base-info{
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px;
}
.head{
    font-size: 13px;
    margin-left: -10px;
}
.base-info-box{
    display: flex;
    gap: 5px;
}
</style>