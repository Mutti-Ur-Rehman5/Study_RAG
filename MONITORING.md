# StudyMate AI - Production Monitoring & Maintenance

## Daily Checks (5 min)

### 1. Health Check
```bash
curl https://your-app.vercel.app/api/health
```
Expected response:
```json
{
  "status": "ok",
  "message": "StudyMate AI Serverless API running",
  "timestamp": "2025-07-05T10:30:00.000Z"
}
```

### 2. Vercel Dashboard
- [ ] Check latest deployment status
- [ ] Review error rate in Analytics
- [ ] Check build duration

### 3. MongoDB Atlas
- [ ] Check connection count
- [ ] Verify no connection errors
- [ ] Review query performance

## Weekly Checks (15 min)

### 1. Performance Metrics
```bash
# Check API response times
# In Vercel Dashboard → Analytics → API Routes

# Expected:
# - Health: < 100ms
# - Auth: < 200ms
# - Chat: < 3000ms
```

### 2. Error Logs
- [ ] Check Vercel logs for errors
- [ ] Check MongoDB slow queries
- [ ] Review failed uploads

### 3. Database Health
```bash
# In MongoDB Atlas:
# - Check disk usage
# - Verify backups completed
# - Review index performance
```

### 4. Security Audit
- [ ] Review API keys (rotate every 90 days)
- [ ] Check MongoDB IP whitelist
- [ ] Review user permissions
- [ ] Check for suspicious login attempts

## Monthly Checks (30 min)

### 1. Database Maintenance
```bash
# MongoDB Atlas → Maintenance
- [ ] Run data validation
- [ ] Optimize indexes
- [ ] Review query patterns
```

### 2. Performance Analysis
```bash
# Vercel Dashboard → Analytics
- [ ] Analyze traffic patterns
- [ ] Check peak usage times
- [ ] Review 95th percentile latency
```

### 3. Capacity Planning
- [ ] Project growth trajectory
- [ ] Estimate when upgrades needed
- [ ] Plan infrastructure changes

### 4. Cost Review
- [ ] Vercel usage costs
- [ ] MongoDB Atlas costs
- [ ] Other service costs

## Alerts to Set Up

### Vercel Alerts

1. **Deployment Failure**
   - Trigger: Build fails
   - Action: Check build logs, fix and redeploy

2. **High Error Rate**
   - Trigger: 5% of requests fail
   - Action: Check logs, investigate issue

3. **Slow Response Time**
   - Trigger: P95 latency > 5s
   - Action: Optimize queries, scale up

### MongoDB Alerts

1. **Connection Limit**
   - Trigger: 80% of connection pool used
   - Action: Optimize connection handling

2. **Disk Usage**
   - Trigger: 80% disk used
   - Action: Archive old data, upgrade

3. **CPU Usage**
   - Trigger: 80% CPU for 5+ min
   - Action: Optimize queries, scale up

## Optimization Tips

### Frontend Performance

```javascript
// Use React DevTools Profiler
// 1. Check render times
// 2. Find slow components
// 3. Use React.memo() for optimization

// Lighthouse audit
// Target: 90+ score
```

### API Performance

```javascript
// Add response time logging
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path}: ${duration}ms`);
  });
  next();
});
```

### Database Performance

```javascript
// Add indexes for common queries
db.documents.createIndex({ userId: 1, createdAt: -1 });
db.chats.createIndex({ documentId: 1, userId: 1 });

// Use explain() to analyze queries
db.documents.find({ userId: '123' }).explain('executionStats');
```

### File Upload Optimization

```javascript
// Limit file size
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

// Use streaming for large files
const stream = fs.createReadStream(file.path);
stream.pipe(uploadHandler);
```

## Common Issues & Solutions

### Issue: High Memory Usage
**Solution:**
1. Check for memory leaks: `node --inspect server.js`
2. Add streaming for large files
3. Implement caching to reduce redundant processing
4. Scale up Vercel function memory

### Issue: Slow Queries
**Solution:**
1. Add database indexes
2. Use MongoDB aggregation pipeline
3. Implement query timeout (5s)
4. Cache frequently accessed data

### Issue: File Upload Failures
**Solution:**
1. Check file size limits
2. Verify disk space on server
3. Check multer configuration
4. Review file type restrictions

### Issue: Concurrent Connection Issues
**Solution:**
1. Implement connection pooling
2. Set connection timeout
3. Add retry logic
4. Monitor connection pool usage

## Scaling Checklist

### When to Scale

Scale **UP** when:
- [ ] P95 latency > 5 seconds
- [ ] Vercel function timeout errors
- [ ] MongoDB connection limit exceeded
- [ ] Disk usage > 80%

### Scaling Steps

1. **Vercel**
   - Upgrade from hobby → pro plan
   - Increase function memory (1024MB → 3008MB)
   - Enable auto-scaling

2. **MongoDB Atlas**
   - Upgrade from M0 → M10 (or higher)
   - Enable sharding for horizontal scaling
   - Increase backup frequency

3. **ChromaDB**
   - Self-hosted: Increase server resources
   - Cloud: Upgrade instance size

## Disaster Recovery

### Backup Plan

```bash
# Manual MongoDB backup
mongodump --uri "mongodb+srv://..." --out ./backup

# Restore from backup
mongorestore --uri "mongodb+srv://..." ./backup
```

### Rollback Procedure

```bash
# In Vercel Dashboard
1. Go to Deployments
2. Find last working deployment
3. Click menu → "Promote to Production"
```

### Communication Plan

- [ ] Notify users of any outages
- [ ] Post status updates to social media
- [ ] Set up status page (StatusPage.io)
- [ ] Keep internal team updated

## Documentation

- Keep these guides up-to-date
- Document all custom configurations
- Log all major changes
- Maintain runbooks for common tasks

## Contact Info

| Role | Name | Contact |
|------|------|---------|
| Admin | Your Name | your@email.com |
| Support | Support Team | support@studymate.ai |
| On-Call | _____ | _____ |

---

**Last Updated:** July 5, 2025  
**Next Review:** August 5, 2025
